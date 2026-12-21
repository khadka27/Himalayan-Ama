"use client"

import { useEffect, useState } from "react"
import { Star, Trash2, CheckCircle, MessageSquare, Eye, EyeOff, Clock } from "lucide-react"
import { toast } from "sonner"
import axiosInstance from "@/services/axios-instance"
import Cookies from "js-cookie"
import Loading from "../loading"
import { DetailList, DetailSheet, StatCard } from "@/components/admin/ui"
import { ChevronRight } from "lucide-react"
import Swal from "sweetalert2"

interface Review {
  _id: string
  userName: string
  userEmail: string
  rating: number
  review: string
  flat?: {
    flatName: string
  }
  isPublished: boolean
  createdAt: string
}

export function ReviewsSection() {
  const [selected, setSelected] = useState<Review | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const TOKEN = Cookies.get("auth_token")

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.get("/api/v1/review", {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })

      if (data.success) {
        setReviews(data.reviews)
      }
    } catch (err) {
      const Err = err as Error
      toast.error(Err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async (id: string) => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.patch(
        `/api/v1/review/status`,
        { id, status: true },
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      )

      if (data.success) {
        setReviews(reviews.map((r) => (r._id === id ? { ...r, isPublished: true } : r)))
        toast.success("Review approved")
      }
    } catch (err) {
      const Err = err as Error
      toast.error(Err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete this review?",
      text: "You won't be able to undo this.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#64748b",
      background: "#ffffff",
      color: "#0f172a"
    });

    if (!result.isConfirmed) return;

    try {
      setIsLoading(true)
      const { data } = await axiosInstance.delete(`/api/v1/review/${id}`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })
      if (data.success) {
        setReviews(reviews.filter((r) => r._id !== id))
        toast.success("Review deleted successfully")
      }
    } catch (err) {
      const Err = err as Error
      toast.error(Err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const getInitials = (name?: string | null) => {
    return name
      ?.split(" ")
      .filter(word => word.length > 0)
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "??"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
          />
        ))}
      </div>
    )
  }

  const getStatusBadge = (isPublished: boolean) => {
    return isPublished ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-100">
        <Eye size={10} /> Approved
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-amber-50 text-amber-700 border-amber-100">
        <EyeOff size={10} /> Pending
      </span>
    )
  }

  const pendingCount = reviews.filter((r) => !r.isPublished).length
  const approvedCount = reviews.filter((r) => r.isPublished).length
  const totalCount = reviews.length
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0"

  return (
    <div className="space-y-6">
      {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard label="All reviews" value={totalCount} icon={MessageSquare} />
        <StatCard label="Published" value={approvedCount} icon={CheckCircle} tone="success" />
        <StatCard label="Waiting" value={pendingCount} icon={MessageSquare} tone={pendingCount ? "warning" : "neutral"} />
        <StatCard label="Average rating" value={averageRating} icon={Star} tone="accent" />
      </div>

      {/* Reviews Table */}
      <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <h2 className="text-[15px] font-semibold text-ink">All reviews</h2>
          <span className="text-sm text-ink-3 tabular">{totalCount} total</span>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-20 px-6">
            <div className="w-16 h-12 bg-slate-50 rounded-lg flex items-center justify-center mx-auto mb-6 text-slate-200">
              <MessageSquare size={32} />
            </div>
            <p className="text-slate-500 font-medium">No reviews found in the database.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead>
                <tr className="bg-paper-2">
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Guest</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Apartment</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Rating</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Review</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-ink-3 border-b border-hairline">Date</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-ink-3 border-b border-hairline"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {reviews.map((review) => (
                  <tr key={review._id} onClick={() => setSelected(review)} className="cursor-pointer hover:bg-paper-2 transition-colors">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xs font-semibold text-blue-600 border border-blue-100">
                          {getInitials(review.userName)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{review.userName}</p>
                          <p className="text-xs font-medium text-slate-400">{review.userEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-slate-600">{review.flat?.flatName || "Unknown Stay"}</span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      {renderStars(review.rating)}
                    </td>
                    <td className="px-5 py-4">
                      <p className="line-clamp-2 max-w-xs text-sm leading-relaxed text-ink-2">{review.review}</p>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      {getStatusBadge(review.isPublished)}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="text-xs font-semibold text-slate-400">{formatDate(review.createdAt)}</span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelected(review)
                        }}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hairline px-3 text-sm font-medium text-ink hover:bg-paper-2"
                      >
                        Open <ChevronRight className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
                    </div>
        )}
      </div>

      <DetailSheet
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.userName ?? ""}
        subtitle={selected ? `${selected.flat?.flatName ?? "Unknown stay"} · ${formatDate(selected.createdAt)}` : undefined}
        footer={
          selected && (
            <>
              {!selected.isPublished && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={async () => {
                    await handleApprove(selected._id)
                    setSelected(null)
                  }}
                >
                  <Eye className="h-4 w-4" /> Publish on website
                </button>
              )}
              <a href={`mailto:${selected.userEmail}`} className="btn-quiet">
                Email guest
              </a>
              <button
                type="button"
                className="btn-quiet ml-auto text-red-700 hover:border-red-200 hover:bg-red-50"
                onClick={async () => {
                  const r = selected
                  setSelected(null)
                  await new Promise((res) => setTimeout(res, 250)) // let the sheet release focus before the confirm dialog
                  await handleDelete(r._id)
                }}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </>
          )
        }
      >
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              {renderStars(selected.rating)}
              {getStatusBadge(selected.isPublished)}
            </div>
            <p className="whitespace-pre-wrap font-serif text-xl leading-relaxed text-ink">&ldquo;{selected.review}&rdquo;</p>
            <DetailList
              items={[
                ["Guest", selected.userName],
                ["Email", <a key="e" href={`mailto:${selected.userEmail}`} className="text-accent-700 hover:underline">{selected.userEmail}</a>],
                ["Apartment", selected.flat?.flatName ?? "Unknown stay"],
                ["Rating", `${selected.rating} out of 5`],
              ]}
            />
          </div>
        )}
      </DetailSheet>
    </div>
  )
}
