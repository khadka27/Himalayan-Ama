// Places where guests can check us independently. Add a platform only once its page is live and
// confirmed to be ours, and copy the score and count from that page.

export interface Listing {
  name: string
  url: string
  /** Score exactly as the platform shows it. */
  score: string
  outOf: number
  reviewCount: number
}

export const googleListing: Listing = {
  name: "Google",
  url: "https://www.google.com/maps?cid=17690292121393195745",
  score: "5.0",
  outOf: 5,
  reviewCount: 22,
}

export const bookingListing: Listing = {
  name: "Booking.com",
  url: "https://www.booking.com/hotel/np/himalayan-aama-apartment.html",
  score: "9.8",
  outOf: 10,
  reviewCount: 11,
}

export const listings: Listing[] = [googleListing, bookingListing]

/** When the scores above were last copied. Update it together with them. */
export const listingsCheckedOn = "December 2026"
