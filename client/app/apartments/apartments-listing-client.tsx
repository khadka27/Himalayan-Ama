"use client"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { StaySearch } from "@/components/stay-search"
import { formatStayRange, parseStay, stayNights, stayQueryString } from "@/lib/stay"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Search } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { FlatCard, FlatGridSkeleton } from "@/components/flat-card"
import { ApartmentBookingModal } from "@/components/apartment-booking-modal"
import Hero from "@/components/hero"
import { useApp, type Flat } from "@/context/AppContext"

export default function ApartmentsPage({ initialFlats }: { initialFlats: Flat[] }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedFlat, setSelectedFlat] = useState<Flat | null>(null)

  const { flats: loadedFlats, offers, isLoadingFlats: isFetchingFlats } = useApp()
  // Show the server-rendered list until the browser has fetched its own.
  const flats = loadedFlats.length > 0 ? loadedFlats : initialFlats
  const isLoadingFlats = isFetchingFlats && flats.length === 0
  const router = useRouter()
  const params = useSearchParams()
  const stay = useMemo(() => parseStay(params), [params])
  const nights = stayNights(stay)
  const range = formatStayRange(stay)

  const locations = ["all", ...Array.from(new Set(flats.map(f => f.location)))]

  // Filter flats based on search and location
  const filteredFlats = flats.filter((flat) => {
    const matchesSearch =
      (flat.flatName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        flat.location.toLowerCase().includes(searchQuery.toLowerCase())) &&
      flat.isActive

    if (selectedLocation === "all") return matchesSearch

    return matchesSearch && flat.location === selectedLocation
  })

  const handleBookNow = (flat: Flat) => {
    setSelectedFlat(flat)
    setIsBookingOpen(true)
  }

  const renderFlats = () => {
    if (isLoadingFlats) {
      return <FlatGridSkeleton />
    }

    if (flats.filter((f) => f.isActive).length === 0) {
      return (
        <div className="border-y border-hairline py-12">
          <p className="text-lg text-ink">No apartments are listed right now.</p>
          <p className="mt-1 text-ink-2">
            Message us on{" "}
            <a href="https://wa.me/9779816685279" target="_blank" rel="noopener noreferrer" className="link">
              WhatsApp
            </a>{" "}
            and we&apos;ll tell you what&apos;s free for your dates.
          </p>
        </div>
      )
    }

    if (filteredFlats.length === 0) {
      return (
        <div className="border-y border-hairline py-12">
          <p className="text-lg text-ink">Nothing matches that search.</p>
          <button
            type="button"
            className="link mt-2 text-[15px]"
            onClick={() => {
              setSearchQuery("")
              setSelectedLocation("all")
            }}
          >
            Clear filters
          </button>
        </div>
      )
    }

    return (
      <Reveal as="ul" stagger className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFlats.map((flat) => (
          <FlatCard key={flat._id} flat={flat} offers={offers} stay={stay} onBook={() => handleBookNow(flat)} />
        ))}
      </Reveal>
    )
  }

  const chip = (active: boolean) =>
    `h-10 shrink-0 rounded-md border px-4 text-sm font-medium transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-ink/15 text-ink-2 hover:border-ink/35 hover:text-ink"
    }`

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <Hero
        title={range ? `Stays for ${range}` : "Apartments in Lakeside"}
        description={
          range
            ? `${nights} ${nights === 1 ? "night" : "nights"}, ${stay.guests} ${stay.guests === 1 ? "guest" : "guests"}. Totals include current offers.`
            : "One-bedroom apartments with a kitchen and a BBQ yard. Add your dates to see the total for your stay."
        }
      />

      <section className="border-b border-hairline bg-paper-2 py-5">
        <div className="container-page">
          <StaySearch
            key={params?.toString()}
            variant="bar"
            initial={stay}
            className="shadow-none"
            onSearch={(next) => router.replace(`/apartments${stayQueryString(next)}`, { scroll: false })}
          />
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-page">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="flat-search" className="sr-only">Search apartments</label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
              <input
                id="flat-search"
                type="search"
                placeholder="Search by name or area"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="field pl-10"
              />
            </div>

            {locations.length > 2 && (
              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:pb-0" role="group" aria-label="Filter by area">
                <button type="button" className={chip(selectedLocation === "all")} aria-pressed={selectedLocation === "all"} onClick={() => setSelectedLocation("all")}>
                  All areas
                </button>
                {locations.filter((l) => l !== "all").map((loc) => (
                  <button key={loc} type="button" className={chip(selectedLocation === loc)} aria-pressed={selectedLocation === loc} onClick={() => setSelectedLocation(loc)}>
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="mt-8 text-sm text-ink-3 tabular" aria-live="polite">
            {isLoadingFlats ? "Loading apartments" : `${filteredFlats.length} ${filteredFlats.length === 1 ? "apartment" : "apartments"}`}
          </p>
          <div className="mt-4 pb-10 md:pb-16">{renderFlats()}</div>
        </div>
      </section>

      <Footer />

      <ApartmentBookingModal
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        flat={selectedFlat}
        initialStay={stay}
      />
    </div>
  )
}
