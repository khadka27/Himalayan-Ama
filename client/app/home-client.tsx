"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  CookingPot,
  Flame,
  Leaf,
  MapPin,
  ShowerHead,
  Soup,
  Star,
  Wifi,
} from "lucide-react"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ApartmentBookingModal } from "@/components/apartment-booking-modal"
import { FlatCard, FlatGridSkeleton } from "@/components/flat-card"
import { StaySearch } from "@/components/stay-search"
import { Reveal } from "@/components/ui/reveal"
import { useApp, type Flat } from "@/context/AppContext"
import { googleRating, googleReviews } from "@/lib/google-reviews"

const u = (id: string, w = 2000) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const HERO_IMAGE = u("photo-1544735716-392fe2489ffa", 2400)

const amenities = [
  { icon: CookingPot, title: "Your own kitchen", body: "Utensils, fridge, gas, plus basic spices, oil, tea and coffee." },
  { icon: Flame, title: "BBQ in the yard", body: "An open compound for slow evenings outside." },
  { icon: Leaf, title: "Yoga hall access", body: "Free for guests, for practice or just quiet time." },
  { icon: Soup, title: "First meal on us", body: "A complimentary first-day meal after your journey." },
  { icon: Wifi, title: "Free Wi-Fi", body: "Good enough for remote work and trip planning." },
  { icon: ShowerHead, title: "Hot shower, fresh linen", body: "Clean towels and linen for every stay." },
]

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d878.8156819840887!2d83.9399961!3d28.2297043!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595c96a3e7797%3A0xf5808af50c886ae1!2sHimalayan%20Aama%20Apartment!5e1!3m2!1sen!2snp!4v1770621608284!5m2!1sen!2snp"

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-amber-400 text-amber-400`} />
      ))}
    </span>
  )
}

export default function HomePage({ initialFlats }: { initialFlats: Flat[] }) {
  const { flats: loadedFlats, offers, isLoadingFlats: isFetchingFlats } = useApp()
  // Show the server-rendered list until the browser has fetched its own.
  const flats = loadedFlats.length > 0 ? loadedFlats : initialFlats
  const isLoadingFlats = isFetchingFlats && flats.length === 0
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedFlat, setSelectedFlat] = useState<any | null>(null)

  const displayedFlats = flats.filter((f) => f.isActive).slice(0, 6)
  const featuredReviews = googleReviews.slice(0, 3)

  return (
    <div className="min-h-screen bg-paper">
      <Header overlay />

      {/* ---------- Hero: full-bleed photo, headline, booking search ---------- */}
      <section className="relative">
        <div className="relative h-[78svh] min-h-[560px] max-h-[780px] overflow-hidden bg-night">
          <Image src={HERO_IMAGE} alt="Snow peaks of the Himalaya" fill priority sizes="100vw" className="object-cover" />
          {/* Scrims for legible white text, top (header) and bottom (headline) */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-night/70 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-night/80 via-night/40 to-transparent lg:w-3/4" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/80 to-transparent" />

          <div className="container-page relative flex h-full flex-col justify-end pb-24 sm:pb-24">
            <Reveal stagger className="max-w-3xl">
              <Link href="/reviews" className="inline-flex items-center gap-2 text-sm font-medium text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.4)] hover:underline">
                <Stars className="h-3.5 w-3.5" />
                <span className="tabular">
                  {googleRating.average.toFixed(1)} · {googleRating.count} Google reviews
                </span>
              </Link>
              <h1 className="mt-4 max-w-2xl font-serif text-[2.6rem] font-medium leading-[1.02] tracking-[-0.025em] !text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.25)] sm:text-6xl lg:text-[4.25rem]">
                A quiet home in the hills of Pokhara
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
                Self-catering one-bedroom apartments near Lakeside. Your own kitchen, a BBQ yard and birdsong in the morning.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Search bar overlaps the photo edge */}
        <div className="container-page relative z-10 -mt-14 sm:-mt-12">
          <StaySearch />
        </div>
      </section>

      {/* ---------- Apartments ---------- */}
      <section id="featured" className="pb-20 pt-20 md:pb-28 md:pt-24">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="h-section">Choose your apartment</h2>
              <p className="mt-3 text-lg text-ink-2">Prices per night. Current offers are already applied.</p>
            </div>
            <Link href="/apartments" className="link inline-flex items-center gap-1.5 text-[15px]">
              All apartments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            {isLoadingFlats ? (
              <FlatGridSkeleton count={3} />
            ) : displayedFlats.length === 0 ? (
              <div className="rounded-lg border border-hairline p-8">
                <p className="text-lg text-ink">No apartments are listed right now.</p>
                <p className="mt-1 text-ink-2">
                  Message us on{" "}
                  <a href="https://wa.me/9779816685279" className="link">WhatsApp</a>{" "}
                  and we&apos;ll tell you what&apos;s free for your dates.
                </p>
              </div>
            ) : (
              <Reveal as="ul" stagger className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {displayedFlats.map((flat) => (
                  <FlatCard
                    key={flat._id}
                    flat={flat}
                    offers={offers}
                    onBook={() => {
                      setSelectedFlat(flat)
                      setIsBookingOpen(true)
                    }}
                  />
                ))}
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ---------- The stay: photo mosaic + amenities ---------- */}
      <section className="border-t border-hairline bg-paper-2 py-20 md:py-28">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="grid aspect-[5/4] grid-cols-2 grid-rows-2 gap-3 lg:col-span-6 lg:aspect-auto lg:min-h-[520px]">
            <div className="relative row-span-2 overflow-hidden rounded-lg">
              <Image src={u("photo-1502672260266-1c1ef2d93688", 1200)} alt="Living room" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" loading="lazy" />
            </div>
            <div className="relative overflow-hidden rounded-lg">
              <Image src={u("photo-1600585154340-be6161a56a0c", 900)} alt="Bright living space" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" loading="lazy" />
            </div>
            <div className="relative overflow-hidden rounded-lg">
              <Image src={u("photo-1618221195710-dd6b41faaea6", 900)} alt="Sitting room" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" loading="lazy" />
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <h2 className="h-section">Everything for a slow stay</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Live like a local: shop at the market, cook what you like, and come home to a quiet place in the hills.
            </p>
            <Reveal as="ul" stagger className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {amenities.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-accent-700 ring-1 ring-hairline">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold tracking-normal text-ink">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
            <Link href="/services" className="link mt-10 inline-flex items-center gap-1.5 text-[15px]">
              All amenities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Reviews on night ---------- */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] !text-white sm:text-4xl lg:text-[2.75rem]">
                &ldquo;A small paradise. We extended our stay.&rdquo;
              </h2>
            </div>
            <div className="flex items-center gap-5 lg:col-span-5 lg:justify-end">
              <p className="font-serif text-6xl leading-none tabular">{googleRating.average.toFixed(1)}</p>
              <div>
                <Stars />
                <p className="mt-1.5 text-sm text-white/70">{googleRating.count} reviews on Google</p>
              </div>
            </div>
          </div>

          <Reveal as="ul" stagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredReviews.map((r) => (
              <li key={r.id} className="flex flex-col rounded-lg border border-night-line bg-night-2 p-6">
                <Stars className="h-3.5 w-3.5" />
                <p className="mt-4 line-clamp-6 grow text-[15px] leading-relaxed text-white/85">{r.reviewText}</p>
                <p className="mt-6 text-sm">
                  <span className="font-medium text-white">{r.name}</span>
                  <span className="text-white/55"> · {r.dateText.replace("Google Review · ", "")}</span>
                </p>
              </li>
            ))}
          </Reveal>

          <Link href="/reviews" className="mt-10 inline-flex items-center gap-1.5 text-[15px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            Read all reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ---------- Location ---------- */}
      <section className="py-20 md:py-28">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="h-section">Where you&apos;ll be</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Street No. 16, Lakeside, Pokhara. Close to Phewa Lake, the cafés and the trails up to Sarangkot, yet quiet
              enough to hear the birds.
            </p>
            <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
              {[
                ["WhatsApp or call", "+977 981 668 5279", "https://wa.me/9779816685279"],
                ["Email", "info@himalayanaama.com", "mailto:info@himalayanaama.com"],
              ].map(([label, value, href]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-sm text-ink-3">{label}</dt>
                  <dd>
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-medium text-ink tabular hover:text-accent-700">
                      {value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Himalayan+Aama+Apartment+Pokhara"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-quiet mt-8"
            >
              <MapPin className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="h-[360px] overflow-hidden rounded-lg border border-hairline sm:h-[440px] lg:h-full lg:min-h-[440px]">
              <iframe
                src={MAP_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map: Himalayan Aama Apartment, Lakeside, Pokhara"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA over photo ---------- */}
      <section className="relative overflow-hidden bg-night">
        <Image src={u("photo-1560448204-e02f11c3d0e2", 2000)} alt="Apartment living room" fill sizes="100vw" className="object-cover opacity-35" loading="lazy" />
        <div className="container-page relative py-20 md:py-28">
          <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.05] tracking-[-0.02em] !text-white sm:text-5xl">
            Pick your dates. We&apos;ll have the kettle on.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/apartments" className="btn-light h-12 px-6 text-[15px]">
              Check availability
            </Link>
            <a href="https://wa.me/9779816685279" target="_blank" rel="noopener noreferrer" className="text-[15px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              Or ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <ApartmentBookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} flat={selectedFlat} />
    </div>
  )
}
