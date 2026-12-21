"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { format, parseISO, isWithinInterval, differenceInDays } from "date-fns"
import { Home, Calendar as CalendarIcon, DollarSign, History, MapPin, CheckCircle2, XCircle, Clock, Users, ArrowRight } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import Cookies from "js-cookie"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/admin/ui"

interface Flat {
    _id: string
    flatName: string
    location: string
    price: number
    isActive: boolean
    imagesUri: string[]
}

interface Booking {
    _id: string
    userName: string
    email: string
    phone: string
    startDate: string
    endDate: string
    status: string
    isVerified: boolean
    participants: number
    message?: string
    createdAt: string
}

interface ApartmentDetailsModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    flat: Flat | null
}

export function ApartmentDetailsModal({ open, onOpenChange, flat }: ApartmentDetailsModalProps) {
    const [bookings, setBookings] = useState<Booking[]>([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (open && flat) {
            fetchBookings()
        }
    }, [open, flat])

    const fetchBookings = async () => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.get(`/api/v1/bookings/flat/${flat?._id}`, {
                headers: { Authorization: `Bearer ${Cookies.get("auth_token")}` },
            })
            if (data.success) {
                setBookings(data.bookings)
            }
        } catch (err) {
            console.error("Failed to fetch bookings", err)
        } finally {
            setIsLoading(false)
        }
    }

    if (!flat) return null

    const verifiedBookings = bookings.filter(b => b.isVerified)
    const totalRevenue = verifiedBookings.reduce((acc, booking) => {
        const start = parseISO(booking.startDate)
        const end = parseISO(booking.endDate)
        const days = Math.max(1, differenceInDays(end, start))
        return acc + (days * flat.price)
    }, 0)

    const disabledDays = (date: Date) => {
        return verifiedBookings.some(booking => {
            const start = parseISO(booking.startDate)
            const end = parseISO(booking.endDate)
            return isWithinInterval(date, { start, end })
        })
    }

    const modifiers = {
        booked: (date: Date) => {
            return verifiedBookings.some(booking => {
                const start = parseISO(booking.startDate)
                const end = parseISO(booking.endDate)
                return isWithinInterval(date, { start, end })
            })
        },
        pending: (date: Date) => {
            return bookings.some(booking => {
                if (booking.isVerified) return false
                if (booking.status !== 'pending' && booking.status !== 'overlap') return false
                const start = parseISO(booking.startDate)
                const end = parseISO(booking.endDate)
                return isWithinInterval(date, { start, end })
            })
        }
    }

    const modifierClassNames = {
        booked: "bg-accent-600 text-white font-semibold rounded-md",
        pending: "bg-amber-100 text-amber-700 font-medium rounded-full"
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'confirmed': return <CheckCircle2 size={14} className="text-emerald-500" />
            case 'rejected': return <XCircle size={14} className="text-red-500" />
            case 'overlap': return <Clock size={14} className="text-amber-500" />
            default: return <Clock size={14} className="text-blue-500" />
        }
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed': return (
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 text-xs font-semibold gap-1.5 px-3 py-1 rounded-full">
                    <CheckCircle2 size={10} /> Confirmed
                </Badge>
            )
            case 'rejected': return (
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-100 text-xs font-semibold gap-1.5 px-3 py-1 rounded-full">
                    <XCircle size={10} /> Rejected
                </Badge>
            )
            case 'overlap': return (
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-100 text-xs font-semibold gap-1.5 px-3 py-1 rounded-full">
                    <Clock size={10} /> Overlap
                </Badge>
            )
            default: return (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 text-xs font-semibold gap-1.5 px-3 py-1 rounded-full">
                    <Clock size={10} /> Pending
                </Badge>
            )
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-4xl p-0 overflow-hidden border-none rounded-lg shadow-2xl h-[85vh] flex flex-col">
                <DialogHeader className="shrink-0 space-y-0 border-b border-hairline px-6 py-5 text-left">
                    <p className="text-sm text-ink-3">Apartment statistics</p>
                    <DialogTitle className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink">{flat.flatName}</DialogTitle>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-ink-2">
                        <MapPin size={14} className="text-ink-3" /> {flat.location}
                    </p>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                    <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <StatCard label="Confirmed revenue" value={`Rs. ${totalRevenue.toLocaleString("en-IN")}`} hint={`${verifiedBookings.length} confirmed bookings`} icon={DollarSign} tone="success" />
                        <StatCard label="Confirmed stays" value={bookings.filter(b => b.isVerified).length} hint="Dates blocked on the calendar" icon={CalendarIcon} tone="accent" />
                        <StatCard label="All requests" value={bookings.length} hint="Including pending and declined" icon={History} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Calendar Section */}
                        <div className="lg:col-span-5 space-y-4">
                            <h4 className="text-sm font-medium text-ink-2">Availability Calendar</h4>
                            <div className="bg-paper rounded-lg border border-hairline p-6">
                                <Calendar
                                    mode="single"
                                    modifiers={modifiers}
                                    modifiersClassNames={modifierClassNames}
                                    className="mx-auto w-full max-w-sm p-0"
                                />
                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-accent-600 rounded-sm" />
                                        <span className="text-sm text-ink-2">Confirmed booking</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-amber-100 rounded-full border border-amber-200" />
                                        <span className="text-sm text-ink-2">Pending or overlapping</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent History Section */}
                        <div className="lg:col-span-7 space-y-4">
                            <h4 className="text-sm font-medium text-ink-2">Booking History</h4>
                            <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
                                <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                                    {isLoading ? (
                                        <div className="p-6 space-y-4">
                                            {[1, 2, 3].map(i => (
                                                <Skeleton key={i} className="h-20 w-full rounded-lg" />
                                            ))}
                                        </div>
                                    ) : bookings.length === 0 ? (
                                        <div className="p-6 text-center text-slate-400">
                                            <History size={48} className="mx-auto mb-4 opacity-10" />
                                            <p className="font-semibold text-sm">No history available</p>
                                        </div>
                                    ) : (
                                        <div className="divide-y divide-hairline">
                                            {bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(booking => (
                                                <div key={booking._id} className="p-6 hover:bg-paper-2 transition-colors">
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-semibold">
                                                                {booking.userName.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <h5 className="font-semibold text-slate-900">{booking.userName}</h5>
                                                                <p className="text-xs font-semibold text-slate-400">
                                                                    {booking.email}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        {getStatusBadge(booking.status)}
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs font-semibold text-slate-600">
                                                        <div className="flex items-center gap-2">
                                                            <CalendarIcon size={14} className="text-slate-300" />
                                                            {format(parseISO(booking.startDate), "MMM d")} - {format(parseISO(booking.endDate), "MMM d, yyyy")}
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Users size={14} className="text-slate-300" />
                                                            {booking.participants} Guests
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Clock size={14} className="text-slate-300" />
                                                            Requested {format(parseISO(booking.createdAt), "d MMM")}
                                                        </div>
                                                    </div>

                                                    {booking.message && (
                                                        <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-500 italic leading-relaxed">
                                                            "{booking.message}"
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-hairline flex justify-end shrink-0">
                    <button
                        onClick={() => onOpenChange(false)}
                        className="btn-primary"
                    >
                        Close Details
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
