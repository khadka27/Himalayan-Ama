"use client"

import { useEffect, useState } from "react"
import { CheckCircle, ChevronRight, Clock, Mail, Users, Calendar, Banknote, Trash2, XCircle } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import Swal from "sweetalert2"
import Loading from "../loading"
import Cookies from "js-cookie"
import { Badge, DetailList, DetailSheet, StatCard, whatsappHref } from "@/components/admin/ui"
import { toast } from "sonner"

interface Booking {
  _id: string
  userName: string
  email: string
  flat?: {
    flatName: string
    price: number
  }
  startDate: string
  endDate: string
  isVerified: boolean
  status?: string
  createdAt: string
  // For backward compatibility or extra info
  participants?: number
  phone?: string
  message?: string
}

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [selected, setSelected] = useState<Booking | null>(null)
  const TOKEN = Cookies.get("auth_token");

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.get("/api/v1/bookings", {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      })

      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error)
      toast.error("Failed to load bookings")
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirm = async (id: string) => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.patch(`/api/v1/bookings/status`,
        { id, isVerified: true },
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })

      if (data.success) {
        if (data.status === "overlap") {
          toast.info("Overlap detected. Booking marked as 'overlap' and user notified.")
        } else {
          toast.success("Booking confirmed")
        }

        setBookings(bookings.map((booking) =>
          booking._id === id ? { ...booking, isVerified: data.status === "confirmed", status: data.status } : booking
        ))
      }
    } catch (error) {
      console.error("Error confirming booking:", error)
      toast.error("Failed to confirm booking")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeny = async (id: string, userName: string) => {
    const result = await Swal.fire({
      title: "Deny Booking?",
      text: `Are you sure you want to deny ${userName}'s booking request? An email notification will be sent.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Deny it",
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#64748b"
    });

    if (!result.isConfirmed) return;

    try {
      setIsLoading(true)
      const { data } = await axiosInstance.delete(`/api/v1/bookings/${id}`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })

      if (data.success) {
        toast.success("Booking request denied and user notified")
        setBookings(bookings.map((b) => b._id === id ? { ...b, status: "rejected", isVerified: false } : b))
      }
    } catch (error) {
      console.error("Error denying booking:", error)
      toast.error("Failed to deny booking")
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return `Rs. ${new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 0
    }).format(amount)}`
  }

  const calculateDuration = (start: string, end: string) => {
    const s = new Date(start)
    const e = new Date(end)
    const diffTime = Math.abs(e.getTime() - s.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays || 1
  }






  const pendingCount = bookings.filter(b => !b.isVerified && b.status !== "rejected" && b.status !== "overlap").length
  const confirmedCount = bookings.filter(b => b.isVerified).length
  const totalRevenue = bookings
    .filter(b => b.isVerified)
    .reduce((acc, b) => {
      const days = calculateDuration(b.startDate, b.endDate)
      return acc + (b.flat?.price || 0) * days
    }, 0)

  return (
    <div className="space-y-6">
      {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard label="All requests" value={bookings.length} icon={Calendar} />
        <StatCard label="Pending" value={pendingCount} icon={Clock} tone={pendingCount ? "warning" : "neutral"} />
        <StatCard label="Confirmed" value={confirmedCount} icon={CheckCircle} tone="success" />
        <StatCard label="Confirmed revenue" value={formatCurrency(totalRevenue)} icon={Banknote} tone="accent" />
      </div>

      {/* Bookings Table */}
      <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
        <div className="px-8 py-6 border-b border-hairline flex items-center justify-between bg-paper-2">
          <h2 className="text-[15px] font-semibold text-ink">All requests</h2>
          <span className="text-sm text-ink-3 tabular">{bookings.length} total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-full">
            <thead>
              <tr className="bg-paper-2">
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Guest</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Property</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Stay Window</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Details</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Status</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-ink-3 border-b border-hairline whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {bookings.map((booking) => (
                <tr key={booking._id} onClick={() => setSelected(booking)} className="cursor-pointer hover:bg-paper-2 transition-colors">
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xs font-semibold text-blue-600 border border-blue-100">
                        {booking.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{booking.userName}</p>
                        <p className="text-xs font-medium text-slate-400">{booking.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-slate-600">{booking.flat?.flatName || "Unknown Property"}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <Calendar size={12} className="text-blue-400" />
                        {formatDate(booking.startDate)}
                      </div>
                      <div className="text-xs font-semibold text-slate-400 px-5">
                        to {formatDate(booking.endDate)}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <Users size={12} className="text-slate-300" />
                        <span>{booking.participants || 1} Guests</span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {formatCurrency((booking.flat?.price || 0) * calculateDuration(booking.startDate, booking.endDate))}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    {booking.status === "overlap" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-red-50 text-red-700 border-red-100">
                        <XCircle size={10} /> Overlap
                      </span>
                    ) : booking.status === "rejected" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-slate-100 text-slate-500 border-slate-200">
                        <XCircle size={10} /> Denied
                      </span>
                    ) : booking.isVerified ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-100">
                        <CheckCircle size={10} /> Confirmed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-amber-50 text-amber-700 border-amber-100">
                        <Clock size={10} /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-3 transition-opacity">
                      {!booking.isVerified && booking.status !== "overlap" && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleConfirm(booking._id) }}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent-600 px-3 text-sm font-medium text-white hover:bg-accent-700"
                        >
                          <CheckCircle className="h-4 w-4" /> Confirm
                        </button>
                      )}
                      {!booking.isVerified && booking.status !== "rejected" && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeny(booking._id, booking.userName) }}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hairline px-3 text-sm font-medium text-ink-2 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <XCircle className="h-4 w-4" /> Decline
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setSelected(booking) }}
                        className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-sm font-medium text-ink-2 hover:bg-paper-2 hover:text-ink"
                      >
                        Open <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <div className="text-center py-20 px-6">
              <div className="w-16 h-12 bg-slate-50 rounded-lg flex items-center justify-center mx-auto mb-6 text-slate-200">
                <Calendar size={32} />
              </div>
              <p className="text-slate-500 font-medium">No booking inquiries found yet.</p>
            </div>
          )}
                </div>
      </div>

      <DetailSheet
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.userName ?? ""}
        subtitle={selected ? `Requested ${formatDate(selected.createdAt)}` : undefined}
        footer={
          selected && (
            <>
              {!selected.isVerified && selected.status !== "overlap" && (
                <button type="button" className="btn-primary" onClick={async () => { await handleConfirm(selected._id); setSelected(null) }}>
                  <CheckCircle className="h-4 w-4" /> Confirm booking
                </button>
              )}
              {whatsappHref(selected.phone) && (
                <a href={whatsappHref(selected.phone, `Namaste ${selected.userName.split(" ")[0]}, this is Himalayan Aama about your booking request.`)!} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                  WhatsApp
                </a>
              )}
              <a href={`mailto:${selected.email}`} className="btn-quiet">
                <Mail className="h-4 w-4" /> Email
              </a>
              {!selected.isVerified && selected.status !== "rejected" && (
                <button type="button" className="btn-quiet ml-auto text-red-700 hover:border-red-200 hover:bg-red-50" onClick={async () => { const b = selected; setSelected(null); await new Promise((r) => setTimeout(r, 250)); await handleDeny(b._id, b.userName) }}>
                  <XCircle className="h-4 w-4" /> Decline
                </button>
              )}
            </>
          )
        }
      >
        {selected && (() => {
          const nights = calculateDuration(selected.startDate, selected.endDate)
          const status = selected.status === "overlap" ? <Badge tone="danger">Overlaps another stay</Badge>
            : selected.status === "rejected" ? <Badge>Declined</Badge>
            : selected.isVerified ? <Badge tone="success">Confirmed</Badge>
            : <Badge tone="warning">Pending</Badge>
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-lg bg-paper-2 p-4">
                <div className="tabular">
                  <p className="text-sm text-ink-3">{selected.flat?.flatName ?? "Apartment"}</p>
                  <p className="mt-1 text-lg font-medium text-ink">
                    {formatDate(selected.startDate)} – {formatDate(selected.endDate)}
                  </p>
                  <p className="text-sm text-ink-2">
                    {nights} {nights === 1 ? "night" : "nights"} · {selected.participants ?? 1} {(selected.participants ?? 1) === 1 ? "guest" : "guests"}
                  </p>
                </div>
                {status}
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-ink-2">Message from guest</p>
                <p className="whitespace-pre-wrap rounded-lg border border-hairline p-4 text-[15px] leading-relaxed text-ink">
                  {selected.message?.trim() || <span className="text-ink-3">No message.</span>}
                </p>
              </div>
              <DetailList
                items={[
                  ["Email", <a key="e" href={`mailto:${selected.email}`} className="text-accent-700 hover:underline">{selected.email}</a>],
                  ["Phone", selected.phone ? <a key="p" href={`tel:${selected.phone.replace(/\s/g, "")}`} className="text-accent-700 hover:underline">{selected.phone}</a> : "Not given"],
                  ["Rate", selected.flat ? `${formatCurrency(selected.flat.price)} / night` : undefined],
                  ["Total", selected.flat ? formatCurrency(selected.flat.price * nights) : undefined],
                ]}
              />
            </div>
          )
        })()}
      </DetailSheet>
    </div>
  )
}
