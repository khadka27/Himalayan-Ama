// Real Google reviews provided by the owner. Shared by the home page and /reviews.

export interface FeaturedGoogleReview {
  id: string
  name: string
  rating: number
  dateText: string
  reviewText: string
  googleUrl: string
}

export const googleReviews: FeaturedGoogleReview[] = [
  {
    id: "g1",
    name: "Krishna Thapa",
    rating: 5,
    dateText: "Google Review · 3 months ago",
    reviewText: "Straight from the trekking and we're dead until 10am with pindrop silence. Complimentary breakfast to understand our situation by Shyam, felt a motherly home away from the home. It's small paradise and this has magnets as we extended our staying.",
    googleUrl: "https://share.google/AaVqVqlYDoqvyYMzv",
  },
  {
    id: "g2",
    name: "Khangsar Tenzin Sangpo",
    rating: 5,
    dateText: "Google Review · 3 months ago",
    reviewText: "Spent totally 1 week with full of silence and peaceful. Very supportive host. Walking distance for lakeside. Hiking to Sarangkot. Fresh Veg from the Garden. Self practice yoga. Well equipped kitchen",
    googleUrl: "https://share.google/UX1ss7d09ZLaWJ2lx",
  },
  {
    id: "g3",
    name: "Aarsang",
    rating: 5,
    dateText: "Google Review · 3 months ago",
    reviewText: "I along with my family absolutely enjoyed a week here. It's just 5km away from the lakeside and yet small paradise with Yogic energy and people around. We were invited for their sound healing as gesture of pure love/care which we are still resonating. Susmita is always there to cook for you whenever you're bored to cook. The sound of the birds and trees scenarios are unmatched to anything around. The host Shyam and Pema are pure gem",
    googleUrl: "https://share.google/TNtJsc5YDCG2QqLNt",
  },
  {
    id: "g4",
    name: "Ngawang Tsering",
    rating: 5,
    dateText: "Google Review · 2 months ago",
    reviewText: "Small paradise is located in the hills of Khapaudi village. Surrounded by paddy fields, smell of fruits trees and songs of the birds/insects where Host Mr. SHYAM is Always there to assist and taking care of you. The apartment is tidy with well maintained equipped. Susmita is 24/7 to look around. Well valued of the money you paid.",
    googleUrl: "https://share.google/Atko6ohWyjEcW9HUa",
  },
  {
    id: "g5",
    name: "Jampa Lekdhen",
    rating: 5,
    dateText: "Google Review · 10 months ago",
    reviewText: "Seeing the Phewalake throughout the day and listening to music of birds/insects have been very nostalgic. Complimentary lunch and access to yoga hall. Freshly picked mint and holy basil tea. I'll certainly comeback.",
    googleUrl: "https://share.google/2GVbgzo9nybnpjT1N",
  },
  {
    id: "g6",
    name: "Denisha Gurung",
    rating: 5,
    dateText: "Google Review · 10 months ago",
    reviewText: "Lovely place with so much nature to offering. Listening to those insect and birds singing were so soothing. We're offered the dinner at first night with big smile. Very tranquility throughout the day and night. A lot spot for short hiking.",
    googleUrl: "https://share.google/2ugo6EGTF9B1r8aXm",
  },
  {
    id: "g7",
    name: "Tsering Norbu",
    rating: 5,
    dateText: "Google Review · a year ago",
    reviewText: "Very tranquil and spiritual place to be. The Host Shyam and his teams were all the time assisting as well as making you FEEL like a home. Spent 5nights. I wish; I could stay longer. Freshly picked vegetables from the garden.",
    googleUrl: "https://share.google/6yMR9FhJGsJ1c6NGr",
  },
]

export const googleRating = {
  average: googleReviews.reduce((sum, r) => sum + r.rating, 0) / googleReviews.length,
  count: googleReviews.length,
}
