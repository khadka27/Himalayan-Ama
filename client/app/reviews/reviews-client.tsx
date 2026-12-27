"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Footer } from "@/components/layout/footer"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Loader2, ExternalLink } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/layout/header"
import { ListingScores } from "@/components/listing-scores"
import Hero from "@/components/hero"
import { Reveal } from "@/components/ui/reveal"
import { useApp } from "@/context/AppContext"
import { googleReviews } from "@/lib/google-reviews"

interface Flat {
  _id: string
  flatName: string
}

interface Review {
  _id: string
  userName: string
  userEmail: string
  review: string
  rating: number
  flat?: {
    flatName: string
  }
  createdAt?: string
}


export default function ReviewsPageClient() {
  const { flats } = useApp()

  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [userRating, setUserRating] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [dynamicReviews, setDynamicReviews] = useState<Review[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)


  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    review: "",
  })

  const allFlats = flats.map((flat: Flat) => ({
    id: flat._id,
    title: flat.flatName
  }))

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const setRating = (star: number) => {
    setUserRating(star)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.review || !formData.service) {
      toast.error("Please fill in all required fields")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address")
      return
    }

    try {
      setIsSubmitting(true)

      const payload = {
        userName: formData.name,
        userEmail: formData.email,
        rating: userRating,
        review: formData.review,
        flat: formData.service,
      }

      const { data } = await axiosInstance.post("/api/v1/review", payload)

      if (data.status || data.success) {
        toast.success(data.message || "Review submitted successfully!")
        setFormData({
          name: "",
          email: "",
          service: "",
          review: "",
        })
        setUserRating(5)
        setIsModalOpen(false)
        fetchReviews()
      } else {
        toast.error(data.message || "Failed to submit review")
      }
    } catch (err) {
      const error = err as Error
      toast.error(error.message || "An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.get("/api/v1/review/publishable")
      if (data.status || data.success) {
        setDynamicReviews(data.reviews || [])
      }
    } catch (err) {
      const error = err as Error
      toast.error(error.message || "Failed to load reviews")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredGoogleReviews = selectedRating
    ? googleReviews.filter((r) => r.rating === selectedRating)
    : googleReviews

  const filteredDynamicReviews = selectedRating
    ? dynamicReviews.filter((r) => r.rating === selectedRating)
    : dynamicReviews

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Recent"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const Stars = ({ n, size = "h-4 w-4" }: { n: number; size?: string }) => (
    <span className="flex items-center gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} aria-hidden className={`${size} ${i < n ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
      ))}
    </span>
  )

  const chip = (active: boolean) =>
    `inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md border px-4 text-sm font-medium transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-ink/15 text-ink-2 hover:border-ink/35 hover:text-ink"
    }`

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <Hero
        title="Guest reviews"
        description="What travelers say about their stay at Himalayan Aama: a comfortable, home-like apartment in Lakeside, Pokhara."
      />

      {/* Scores on other sites */}
      <section className="border-b border-hairline py-10" aria-label="Our scores on other sites">
        <div className="container-page">
          <ListingScores />
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-hairline">
        <div className="container-page flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by rating">
            <button type="button" onClick={() => setSelectedRating(null)} aria-pressed={selectedRating === null} className={chip(selectedRating === null)}>
              All <span className="tabular opacity-70">{googleReviews.length + dynamicReviews.length}</span>
            </button>
            {[5, 4, 3].map((val) => (
              <button key={val} type="button" onClick={() => setSelectedRating(val)} aria-pressed={selectedRating === val} className={chip(selectedRating === val)}>
                {val} stars
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setIsModalOpen(true)} className="btn-primary">
            Write a review
          </button>
        </div>
      </section>

      {/* Google reviews */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <h2 className="h-section">From Google</h2>
          <Reveal as="ul" stagger className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {filteredGoogleReviews.map((review) => (
              <li key={review.id} className="flex flex-col border-t border-hairline py-8">
                <Stars n={review.rating} />
                <blockquote className="mt-4 grow font-serif text-xl leading-snug text-ink">
                  &ldquo;{review.reviewText}&rdquo;
                </blockquote>
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[15px]">
                  <p>
                    <span className="font-medium text-ink">{review.name}</span>
                    <span className="text-ink-3"> · Google review</span>
                  </p>
                  <a href={review.googleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-ink-2 hover:text-accent-700">
                    Read on Google <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            ))}
          </Reveal>
          {filteredGoogleReviews.length === 0 && (
            <p className="mt-8 border-t border-hairline pt-8 text-ink-2">No reviews with that rating yet.</p>
          )}
        </div>
      </section>

      {/* Guest stories submitted on the site */}
      {filteredDynamicReviews.length > 0 && (
        <section className="border-t border-hairline bg-paper-2 py-14 md:py-20">
          <div className="container-page">
            <h2 className="h-section">From our guests</h2>
            <Reveal as="ul" stagger className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {filteredDynamicReviews.map((review) => (
                <li key={review._id} className="flex flex-col border-t border-hairline py-8">
                  <Stars n={review.rating} />
                  <blockquote className="mt-4 grow font-serif text-xl leading-snug text-ink">
                    &ldquo;{review.review || ""}&rdquo;
                  </blockquote>
                  <p className="mt-6 text-[15px]">
                    <span className="font-medium text-ink">{review.userName}</span>
                    <span className="text-ink-3">
                      {review.flat?.flatName ? ` · stayed in ${review.flat.flatName}` : ""} · {formatDate(review.createdAt)}
                    </span>
                  </p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Ask */}
      <section className="border-t border-hairline py-14 md:py-20">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="h-section">Stayed with us?</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Trekkers resting up, families, solo travelers and long-stay guests all write different stories. Add yours,
              it helps the next traveler decide.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button type="button" onClick={() => setIsModalOpen(true)} className="btn-primary h-12 px-6 text-[15px]">
              Share your experience
            </button>
          </div>
        </div>
      </section>

      {/* Review modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto p-6 sm:max-w-xl sm:p-8">
          <div>
            <DialogTitle className="font-serif text-3xl font-medium tracking-[-0.02em]">Share your experience</DialogTitle>
            <p className="mt-1 text-ink-2">Your feedback helps us look after the next guest better.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-2 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="rv-name" className="label">Name</Label>
                <input id="rv-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className="field" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rv-email" className="label">Email</Label>
                <input id="rv-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} className="field" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rv-flat" className="label">Which apartment?</Label>
              <Select name="service" value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })} required>
                <SelectTrigger id="rv-flat" className="field !h-11 w-full justify-between">
                  <SelectValue placeholder="Choose where you stayed" />
                </SelectTrigger>
                <SelectContent>
                  {allFlats.map((flat: { id: string; title: string }) => (
                    <SelectItem key={flat.id} value={flat.id}>{flat.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <fieldset className="space-y-1.5">
              <legend className="label">Rating</legend>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} star${star > 1 ? "s" : ""}`}
                    aria-pressed={star <= userRating}
                    className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-paper-2"
                  >
                    <Star className={`h-7 w-7 ${star <= userRating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <Label htmlFor="rv-text" className="label">Your review</Label>
              <textarea id="rv-text" name="review" rows={5} value={formData.review} onChange={handleChange} placeholder="What did you like? What could be better?" className="field h-auto resize-y py-3" required />
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary h-12 w-full text-[15px]">
              {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Publishing</> : "Publish review"}
            </button>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
