import { differenceInCalendarDays, format, isValid, parseISO } from "date-fns"

/** The dates and guests a visitor is searching for, carried in the URL (?from=&to=&guests=). */
export interface StayQuery {
  from?: Date
  to?: Date
  guests: number
}

export const toISODate = (d: Date) => format(d, "yyyy-MM-dd")

export function parseStay(params: URLSearchParams | null): StayQuery {
  const read = (k: string) => {
    const v = params?.get(k)
    if (!v) return undefined
    const d = parseISO(v)
    return isValid(d) ? d : undefined
  }
  const from = read("from")
  let to = read("to")
  if (from && to && to <= from) to = undefined
  const guests = Math.min(10, Math.max(1, Number(params?.get("guests")) || 1))
  return { from, to, guests }
}

export function stayNights(stay: StayQuery) {
  return stay.from && stay.to ? differenceInCalendarDays(stay.to, stay.from) : 0
}

export function stayQueryString(stay: StayQuery) {
  const q = new URLSearchParams()
  if (stay.from) q.set("from", toISODate(stay.from))
  if (stay.to) q.set("to", toISODate(stay.to))
  if (stay.guests > 1) q.set("guests", String(stay.guests))
  const s = q.toString()
  return s ? `?${s}` : ""
}

export const formatStayRange = (stay: StayQuery) =>
  stay.from && stay.to ? `${format(stay.from, "d MMM")} – ${format(stay.to, "d MMM yyyy")}` : null

/** Price after any active offer for this flat. */
export function priceFor(flat: { _id: string; price: number }, offers: any[]) {
  const offer = offers.find((o) => (typeof o.flat === "string" ? o.flat === flat._id : o.flat?._id === flat._id))
  const nightly = offer ? Math.round(flat.price * (1 - offer.discountPercentage / 100)) : flat.price
  return { nightly, offer }
}

export const money = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`
