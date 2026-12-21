"use client"

import Link from "next/link"
import Image from "next/image"
import { CookingPot, Flame, Images, Wifi } from "lucide-react"

import { StayQuery, money, priceFor, stayNights, stayQueryString } from "@/lib/stay"

const FALLBACK_FLAT_IMAGE =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop"

export function flatImageSrc(flat: { imagesUri?: string[] }, index = 0) {
  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000"
  const uri = flat.imagesUri?.[index]
  if (!uri) return FALLBACK_FLAT_IMAGE
  return uri.startsWith("http") ? uri : `${BACKEND}/images/${uri}`
}

/** Amenities every apartment has (from the Services page "What's included"). */
export const sharedAmenities = [
  { icon: CookingPot, label: "Kitchen" },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Flame, label: "BBQ yard" },
]

interface FlatCardProps {
  flat: { _id: string; flatName: string; location: string; price: number; imagesUri?: string[] }
  offers: any[]
  stay?: StayQuery
  onBook: () => void
}

/** The one apartment card used on the home page and the listing. */
export function FlatCard({ flat, offers, stay, onBook }: FlatCardProps) {
  const { nightly, offer } = priceFor(flat, offers)
  const nights = stay ? stayNights(stay) : 0
  const href = `/apartments/${flat._id}${stay ? stayQueryString(stay) : ""}`
  const photos = flat.imagesUri?.length ?? 0

  return (
    <li className="group flex flex-col">
      <Link href={href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-2">
          <Image
            src={flatImageSrc(flat)}
            alt={flat.flatName}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
          {offer && (
            <span className="absolute left-3 top-3 rounded-md bg-accent-600 px-2.5 py-1 text-xs font-semibold text-white tabular">
              {offer.discountPercentage}% off
            </span>
          )}
          {photos > 1 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-night/75 px-2 py-1 text-xs text-white tabular">
              <Images className="h-3.5 w-3.5" aria-hidden /> {photos}
            </span>
          )}
        </div>

        <div className="mt-4">
          <p className="meta">{flat.location}</p>
          <h3 className="mt-1 font-serif text-[1.4rem] font-medium leading-snug text-ink group-hover:text-accent-700">
            {flat.flatName}
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
            {sharedAmenities.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-ink-3" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4 border-t border-hairline pt-4 tabular">
          <p>
            {offer && <span className="mr-1.5 text-sm text-ink-3 line-through">{money(flat.price)}</span>}
            <span className="text-lg font-semibold text-ink">{money(nightly)}</span>
            <span className="text-sm text-ink-3"> / night</span>
          </p>
          {nights > 0 && (
            <p className="text-right text-sm text-ink-2">
              <span className="font-semibold text-ink">{money(nightly * nights)}</span> total
              <span className="block text-xs text-ink-3">
                {nights} {nights === 1 ? "night" : "nights"}
              </span>
            </p>
          )}
        </div>
      </Link>
      <button type="button" onClick={onBook} className="btn-quiet mt-4 w-full">
        {nights > 0 ? "Book these dates" : "Check dates"}
      </button>
    </li>
  )
}

export function FlatGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="animate-pulse">
          <div className="aspect-[4/3] rounded-lg bg-paper-2" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-1/3 rounded-sm bg-paper-2" />
            <div className="h-6 w-2/3 rounded-sm bg-paper-2" />
            <div className="h-4 w-1/2 rounded-sm bg-paper-2" />
          </div>
          <div className="mt-4 h-11 rounded-md bg-paper-2" />
        </li>
      ))}
    </ul>
  )
}
