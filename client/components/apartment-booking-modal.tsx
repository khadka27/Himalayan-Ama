"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Loader2, ArrowRight } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import Image from "next/image"
import { useApp } from "@/context/AppContext"
import { Calendar } from "@/components/ui/calendar"
import { DateRange, SelectRangeEventHandler } from "react-day-picker"
import { addDays, format, isWithinInterval, parseISO, differenceInDays } from "date-fns"
import { useEffect } from "react"
import type { StayQuery } from "@/lib/stay"

interface Flat {
    _id: string
    flatName: string
    location: string
    price: number
    imagesUri: string[]
}

interface ApartmentBookingModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    flat: Flat | null
    /** Dates/guests the visitor already searched for; pre-fills the form. */
    initialStay?: StayQuery
}

export function ApartmentBookingModal({ open, onOpenChange, flat, initialStay }: ApartmentBookingModalProps) {
    const { offers } = useApp()
    const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
    const [existingBookings, setExistingBookings] = useState<any[]>([])
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        guests: "1",
        message: ""
    })
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (open && flat) {
            fetchBookings()
        }
    }, [open, flat])

    // Pre-fill from the search when the modal opens.
    useEffect(() => {
        if (!open || !initialStay) return
        if (initialStay.from) setDateRange({ from: initialStay.from, to: initialStay.to })
        setFormData((f) => ({ ...f, guests: String(initialStay.guests) }))
    }, [open, initialStay])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onOpenChange(false)
            }
        }
        if (open) {
            window.addEventListener("keydown", handleKeyDown)
        }
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [open])

    const fetchBookings = async () => {
        try {
            const { data } = await axiosInstance.get(`/api/v1/bookings/flat/${flat?._id}`)
            if (data.success) {
                setExistingBookings(data.bookings)
            }
        } catch (err) {
            console.error("Failed to fetch bookings", err)
        }
    }

    const disabledDays = (date: Date) => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        // Pass a custom modifier to distinguishing between past and reserved
        const isPast = date < today
        const isReserved = existingBookings.some(booking => {
            if (!booking.isVerified) return false
            const start = parseISO(booking.startDate)
            const end = parseISO(booking.endDate)
            return isWithinInterval(date, { start, end })
        })

        if (isPast) return true
        if (isReserved) return true
        return false
    }

    const modifiers = {
        past: (date: Date) => {
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            return date < today
        },
        reserved: (date: Date) => {
            return existingBookings.some(booking => {
                if (!booking.isVerified) return false
                const start = parseISO(booking.startDate)
                const end = parseISO(booking.endDate)
                return isWithinInterval(date, { start, end })
            })
        }
    }

    const modifierClassNames = {
        past: "text-slate-300 cursor-not-allowed",
        reserved: "bg-slate-100 text-slate-500 line-through cursor-not-allowed opacity-100"
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!flat) return

        try {
            if (!dateRange?.from || !dateRange?.to) {
                toast.error("Please select a date range")
                return
            }

            // Check if selected range overlaps ANY verified booking
            const hasOverlap = existingBookings.some(booking => {
                if (!booking.isVerified) return false;
                const start = parseISO(booking.startDate);
                const end = parseISO(booking.endDate);

                // standard overlap check: (start1 < end2) && (end1 > start2)
                return (dateRange.from! < end) && (dateRange.to! > start);
            });

            if (hasOverlap) {
                toast.error("Your selected dates overlap with an existing booking. Please pick another range.");
                return;
            }

            setIsSubmitting(true)

            const bookingData = {
                userName: formData.name,
                email: formData.email,
                phone: formData.phone,
                flat: flat._id,
                startDate: dateRange.from.toISOString(),
                endDate: dateRange.to.toISOString(),
                participants: parseInt(formData.guests),
                message: formData.message
            }

            const { data } = await axiosInstance.post("/api/v1/bookings", bookingData)

            if (data.status || data.success) {
                toast.success("Booking inquiry sent successfully!")

                // WhatsApp Redirection
                const phoneNumber = "9779816685279";
                const message = `Namaste! I just submitted a booking inquiry for *${flat.flatName}*.%0A%0ADates: ${format(dateRange.from, "PPP")} - ${format(dateRange.to, "PPP")}%0AGuests: ${formData.guests}%0AName: ${formData.name}%0A%0APlease confirm my stay. Thank you!`;
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
                window.open(whatsappUrl, '_blank');

                onOpenChange(false)
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    guests: "1",
                    message: ""
                })
                setDateRange(undefined)
                setStep(1)
            } else {
                toast.error(data.message || "Failed to send inquiry")
            }
        } catch (err) {
            console.error(err)
            toast.error("An error occurred. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    if (!flat) return null

    const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:4000";
    const imageSrc = flat.imagesUri && flat.imagesUri.length > 0
        ? (flat.imagesUri[0].startsWith("http") ? flat.imagesUri[0] : `${BACKEND}/images/${flat.imagesUri[0]}`)
        : "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2138&auto=format&fit=crop";

    const activeOffer = offers.find(o =>
        (typeof o.flat === 'string' ? o.flat === flat._id : o.flat?._id === flat._id)
    );
    const discountedPrice = activeOffer
        ? Math.round(flat.price * (1 - activeOffer.discountPercentage / 100))
        : flat.price;

    const numberOfNights = dateRange?.from && dateRange?.to
        ? differenceInDays(dateRange.to, dateRange.from)
        : 0;
    const totalPrice = numberOfNights * discountedPrice;

    const hasOverlapSelection = dateRange?.from && dateRange?.to && existingBookings.some(booking => {
        if (!booking.isVerified) return false;
        const start = parseISO(booking.startDate);
        const end = parseISO(booking.endDate);
        return (dateRange.from! < end) && (dateRange.to! > start);
    });

    const fieldCls = "field"
    const money = (n: number) => `Rs. ${n.toLocaleString()}`

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[92vh] overflow-y-auto rounded-md border border-hairline p-0 sm:max-w-[920px]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Stay summary */}
                    <aside className="border-b border-hairline bg-paper-2 p-6 md:col-span-4 md:border-b-0 md:border-r md:p-7">
                        <div className="frame relative hidden aspect-[4/3] md:block">
                            <Image src={imageSrc} alt={flat.flatName} fill sizes="300px" className="object-cover" />
                        </div>
                        <p className="text-sm text-ink-3 md:mt-5">{flat.location}</p>
                        <h3 className="mt-1 font-serif text-2xl font-medium leading-tight">{flat.flatName}</h3>

                        <dl className="mt-5 space-y-3 border-t border-hairline pt-5 text-[15px] tabular">
                            <div className="flex justify-between gap-4">
                                <dt className="text-ink-2">Per night</dt>
                                <dd className="text-right">
                                    {activeOffer && <span className="mr-2 text-ink-3 line-through">{money(flat.price)}</span>}
                                    <span className="font-medium">{money(discountedPrice)}</span>
                                </dd>
                            </div>
                            {dateRange?.from && (
                                <div className="flex justify-between gap-4">
                                    <dt className="text-ink-2">Dates</dt>
                                    <dd className="text-right">
                                        {format(dateRange.from, "d MMM")}
                                        {dateRange.to ? ` to ${format(dateRange.to, "d MMM")}` : ""}
                                    </dd>
                                </div>
                            )}
                            {numberOfNights > 0 && !hasOverlapSelection && (
                                <div className="flex justify-between gap-4 border-t border-hairline pt-3">
                                    <dt className="font-medium">
                                        Total, {numberOfNights} {numberOfNights === 1 ? "night" : "nights"}
                                    </dt>
                                    <dd className="font-semibold">{money(totalPrice)}</dd>
                                </div>
                            )}
                        </dl>
                        {activeOffer && (
                            <p className="mt-4 text-sm text-accent-700">{activeOffer.discountPercentage}% offer applied</p>
                        )}
                    </aside>

                    {/* Steps */}
                    <div className="p-6 md:col-span-8 md:p-8">
                        <DialogHeader className="text-left">
                            <p className="text-sm text-ink-3 tabular">Step {step} of 2</p>
                            <DialogTitle className="font-serif text-3xl font-medium tracking-[-0.02em]">
                                {step === 1 ? "Choose your dates" : "Your details"}
                            </DialogTitle>
                        </DialogHeader>

                        {step === 1 ? (
                            <div className="mt-6 space-y-6">
                                <Calendar
                                    mode="range"
                                    selected={dateRange}
                                    onSelect={setDateRange as SelectRangeEventHandler}
                                    disabled={disabledDays}
                                    modifiers={modifiers}
                                    modifiersClassNames={modifierClassNames}
                                    className="w-full rounded-md border border-hairline p-3"
                                    numberOfMonths={1}
                                />

                                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
                                    <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-accent-600" /> Your dates</li>
                                    <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm border border-hairline bg-slate-100" /> Already booked</li>
                                </ul>

                                {hasOverlapSelection && (
                                    <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                        Some of those days are already booked. Please pick different dates.
                                    </p>
                                )}

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (dateRange?.from && dateRange?.to) {
                                            setStep(2)
                                        } else {
                                            toast.error("Pick a check-in and a check-out date")
                                        }
                                    }}
                                    disabled={!!hasOverlapSelection}
                                    className="btn-primary h-12 w-full text-[15px]"
                                >
                                    Continue <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="bk-name" className="label">Full name</Label>
                                        <input id="bk-name" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={fieldCls} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label htmlFor="bk-email" className="label">Email</Label>
                                        <input id="bk-email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={fieldCls} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label htmlFor="bk-phone" className="label">
                                            Phone <span className="font-normal text-ink-3">(optional)</span>
                                        </Label>
                                        <input id="bk-phone" type="tel" autoComplete="tel" placeholder="+977" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={`${fieldCls} tabular`} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label htmlFor="bk-guests" className="label">Guests</Label>
                                        <input id="bk-guests" type="number" min="1" required value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: e.target.value })} className={`${fieldCls} tabular`} />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="bk-msg" className="label">
                                        Anything we should know? <span className="font-normal text-ink-3">(optional)</span>
                                    </Label>
                                    <textarea id="bk-msg" rows={3} placeholder="Arrival time, airport pickup, cot for a child" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${fieldCls} h-auto resize-y py-3`} />
                                </div>

                                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                                    <button type="button" onClick={() => setStep(1)} className="btn-quiet h-12">
                                        Back
                                    </button>
                                    <button type="submit" className="btn-primary h-12 flex-1 text-[15px]" disabled={isSubmitting}>
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" /> Sending request
                                            </>
                                        ) : (
                                            "Send booking request"
                                        )}
                                    </button>
                                </div>
                                <p className="text-sm text-ink-3">
                                    This sends a request, not a payment. We confirm on WhatsApp or email, usually within a day.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
