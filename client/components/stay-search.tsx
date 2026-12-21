"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { addDays, format, parseISO } from "date-fns"
import { CalendarDays, Minus, Plus, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { StayQuery, stayQueryString, toISODate } from "@/lib/stay"

interface StaySearchProps {
  initial?: StayQuery
  /** "hero" floats over a photo; "bar" sits in page flow (listing page). */
  variant?: "hero" | "bar"
  className?: string
  /** Override navigation, e.g. to update the current page's URL instead. */
  onSearch?: (stay: StayQuery) => void
}

/** Check-in / check-out / guests search, the booking-site pattern. Submits to /apartments?from&to&guests. */
export function StaySearch({ initial, variant = "hero", className, onSearch }: StaySearchProps) {
  const router = useRouter()
  const today = toISODate(new Date())
  const [from, setFrom] = useState(initial?.from ? toISODate(initial.from) : "")
  const [to, setTo] = useState(initial?.to ? toISODate(initial.to) : "")
  const [guests, setGuests] = useState(initial?.guests ?? 2)

  const minTo = from ? toISODate(addDays(parseISO(from), 1)) : toISODate(addDays(new Date(), 1))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const stay: StayQuery = {
      from: from ? parseISO(from) : undefined,
      to: to ? parseISO(to) : undefined,
      guests,
    }
    if (onSearch) onSearch(stay)
    else router.push(`/apartments${stayQueryString(stay)}`)
  }

  const cell = "relative flex min-h-16 flex-col justify-center px-4 py-2.5 transition-colors hover:bg-paper-2 focus-within:bg-accent-50"
  const label = "text-xs font-medium text-ink-3"
  // The native date input stays (best picker on mobile) but its raw "dd/mm/yyyy" text is hidden;
  // a friendly label ("Add date" / "Sat, 28 Dec") is drawn over it instead.
  const input =
    "absolute inset-0 h-full w-full cursor-pointer opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
  const pretty = (v: string) => (v ? format(parseISO(v), "EEE, d MMM") : "")
  const value = (v: string) => (
    <span className={cn("text-[15px] font-medium tabular", v ? "text-ink" : "text-ink-3")}>{v ? pretty(v) : "Add date"}</span>
  )

  return (
    <form
      onSubmit={submit}
      aria-label="Search availability"
      className={cn(
        "grid grid-cols-2 overflow-hidden rounded-lg border border-hairline bg-paper md:grid-cols-[1fr_1fr_1fr_auto]",
        variant === "hero" && "shadow-2xl",
        className,
      )}
    >
      <label className={cn(cell, "border-b border-r border-hairline md:border-b-0")}>
        <span className={label}>Check in</span>
        <span className="flex items-center justify-between gap-2">
          {value(from)}
          <CalendarDays className="pointer-events-none h-4 w-4 shrink-0 text-ink-3" aria-hidden />
          <input
            type="date"
            className={input}
            min={today}
            value={from}
            onChange={(e) => {
              setFrom(e.target.value)
              if (to && e.target.value >= to) setTo("")
            }}
            aria-label="Check-in date"
          />
        </span>
      </label>

      <label className={cn(cell, "border-b border-hairline md:border-b-0 md:border-r")}>
        <span className={label}>Check out</span>
        <span className="flex items-center justify-between gap-2">
          {value(to)}
          <CalendarDays className="pointer-events-none h-4 w-4 shrink-0 text-ink-3" aria-hidden />
          <input
            type="date"
            className={input}
            min={minTo}
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-label="Check-out date"
          />
        </span>
      </label>

      <div className={cn(cell, "col-span-2 border-b border-hairline md:col-span-1 md:border-b-0")}>
        <span className={label} id="guests-label">Guests</span>
        <div className="flex items-center justify-between gap-2" role="group" aria-labelledby="guests-label">
          <span className="text-[15px] font-medium text-ink tabular">
            {guests} {guests === 1 ? "guest" : "guests"}
          </span>
          <span className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              aria-label="Fewer guests"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-ink/40 disabled:opacity-30"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(10, g + 1))}
              aria-label="More guests"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-ink/40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </span>
        </div>
      </div>

      <div className="col-span-2 p-2 md:col-span-1">
        <button type="submit" className="btn-primary h-full min-h-12 w-full px-6 text-[15px]">
          <Search className="h-4 w-4" />
          {variant === "hero" ? "Check availability" : "Update"}
        </button>
      </div>
    </form>
  )
}
