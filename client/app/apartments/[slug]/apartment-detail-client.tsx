"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { formatStayRange, money, parseStay, stayNights } from "@/lib/stay"
import { sharedAmenities } from "@/components/flat-card"
import { googleRating } from "@/lib/google-reviews"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowLeft, Leaf, MapPin, Share2, ShowerHead, Soup, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ApartmentBookingModal } from "@/components/apartment-booking-modal"
import { toast } from "sonner"
import { ServiceDetailSkeleton } from "@/components/skeletons/service-detail-skeleton"
import { useApp } from "@/context/AppContext"
import axiosInstance from "@/services/axios-instance"

interface Flat {
  _id: string
  flatName: string
  location: string
  price: number
  isActive: boolean
  imagesUri: string[]
  createdAt?: string
  updatedAt?: string
  description?: string
}

export default function ApartmentDetailPage() {
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string

  const { flats, offers, isLoadingFlats } = useApp()
  const searchParams = useSearchParams()
  const stay = useMemo(() => parseStay(searchParams), [searchParams])
  const nights = stayNights(stay)

  const [flat, setFlat] = useState<Flat | null>(null)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loadingSpecific, setLoadingSpecific] = useState(true)

  useEffect(() => {
    if (!slug) return;

    const fetchSpecificFlat = async (id: string) => {
      try {
        const { data } = await axiosInstance.get(`/api/v1/flats/${id}`);
        if (data.success && data.flat.isActive) {
          setFlat(data.flat);
        } else {
          toast.error("Apartment not found");
          router.push("/apartments");
        }
      } catch (e) {
        console.error(e);
        toast.error("Error loading apartment details");
      } finally {
        setLoadingSpecific(false);
      }
    }

    if (flats.length > 0) {
      const found = flats.find(f => f._id === slug);
      if (found) {
        setFlat(found);
        setLoadingSpecific(false);
        return;
      }
    }

    if (!isLoadingFlats && flats.length > 0 && !flat) {
      const found = flats.find(f => f._id === slug);
      if (found) {
        setFlat(found);
      } else {
        fetchSpecificFlat(slug);
      }
      setLoadingSpecific(false);
    } else if (!isLoadingFlats && flats.length === 0) {
      fetchSpecificFlat(slug);
    }

  }, [slug, flats, isLoadingFlats, router])

  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:4000";

  const toggleBooking = () => setIsBookingOpen(!isBookingOpen)

  if (isLoadingFlats && loadingSpecific) {
    return (
      <div className="min-h-screen">
        <Header />
        <ServiceDetailSkeleton />
        <Footer />
      </div>
    )
  }

  if (!flat) {
    return (
      <div className="min-h-screen bg-paper">
        <Header />
        <div className="container-page pb-24 pt-36">
          <h1 className="font-serif text-4xl font-medium">We couldn&apos;t find that apartment</h1>
          <p className="mt-3 text-lg text-ink-2">It may have been renamed or taken off the site.</p>
          <Link href="/apartments" className="btn-primary mt-8">
            See all apartments
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const images = flat.imagesUri && flat.imagesUri.length > 0
    ? flat.imagesUri.map(uri => uri.startsWith("http") ? uri : `${BACKEND}/images/${uri}`)
    : ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2138&auto=format&fit=crop"];

  const activeOffer = offers.find(o =>
    (typeof o.flat === 'string' ? o.flat === flat._id : o.flat?._id === flat._id)
  );
  const discountedPrice = activeOffer
    ? Math.round(flat.price * (1 - activeOffer.discountPercentage / 100))
    : flat.price;

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: flat.flatName, url })
      } else {
        await navigator.clipboard.writeText(url)
        toast.success("Link copied")
      }
    } catch {
      /* user cancelled the share sheet */
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <div className="container-page flex items-center justify-between pb-6 pt-24 sm:pt-28">
        <Link href="/apartments" className="inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          All apartments
        </Link>
        <button type="button" onClick={handleShare} className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm text-ink-2 hover:bg-paper-2 hover:text-ink">
          <Share2 className="h-4 w-4" />
          Share
        </button>
      </div>

      <section className="pb-20 md:pb-28">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="frame relative aspect-[4/3]">
              <Image
                src={images[selectedImage]}
                alt={`${flat.flatName}, photo ${selectedImage + 1} of ${images.length}`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                priority
              />
              {images.length > 1 && (
                <span className="absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2 py-1 text-xs text-white tabular">
                  {selectedImage + 1} / {images.length}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {images.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show photo ${index + 1}`}
                    aria-current={selectedImage === index}
                    className={`relative aspect-square overflow-hidden rounded-md transition-opacity ${selectedImage === index
                      ? "ring-2 ring-ink ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                      }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <Image src={img} alt="" fill sizes="120px" className="object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-1.5 text-[15px] text-ink-2">
                <MapPin className="h-4 w-4" />
                {flat.location}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">{flat.flatName}</h1>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[15px] text-ink-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
                <span className="font-medium text-ink tabular">{googleRating.average.toFixed(1)}</span>
                <Link href="/reviews" className="underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
                  {googleRating.count} Google reviews
                </Link>
              </p>

              <div className="mt-8 rounded-lg border border-hairline p-6 shadow-lg">
                <p className="flex flex-wrap items-baseline gap-x-2 tabular">
                  <span className="font-serif text-4xl font-medium">Rs. {discountedPrice.toLocaleString()}</span>
                  <span className="text-ink-3">per night</span>
                  {activeOffer && (
                    <span className="text-ink-3 line-through">Rs. {flat.price.toLocaleString()}</span>
                  )}
                </p>
                {activeOffer && (
                  <p className="mt-2 text-sm font-medium text-accent-700">
                    {activeOffer.discountPercentage}% off right now, applied automatically
                  </p>
                )}
                {nights > 0 && (
                  <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-[15px] tabular">
                    <span className="text-ink-2">
                      {formatStayRange(stay)} · {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                    <span className="font-semibold text-ink">{money(discountedPrice * nights)}</span>
                  </div>
                )}
                <button type="button" className="btn-primary mt-6 h-12 w-full text-[15px]" onClick={toggleBooking}>
                  {nights > 0 ? "Request these dates" : "Check dates and book"}
                </button>
                <p className="mt-3 text-center text-sm text-ink-3">No payment now. We confirm within a day.</p>
                <p className="mt-2 text-center text-sm text-ink-3">
                  Questions first?{" "}
                  <a href="https://wa.me/9779816685279" target="_blank" rel="noopener noreferrer" className="link">
                    Message us on WhatsApp
                  </a>
                </p>
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-medium">What this place offers</h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-ink">
                  {[...sharedAmenities, { icon: Leaf, label: "Yoga hall" }, { icon: Soup, label: "First meal free" }, { icon: ShowerHead, label: "Hot shower" }].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-ink-3" aria-hidden /> {label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-medium">About this apartment</h2>
                <p className="mt-3 whitespace-pre-line text-[17px] leading-relaxed text-ink-2">
                  {flat.description || "A furnished one-bedroom apartment with a full kitchen and access to the shared yard and BBQ. Message us for photos of anything you'd like to see before booking."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ApartmentBookingModal
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        flat={flat}
        initialStay={stay}
      />
    </div>
  )
}
