import { Metadata } from 'next'
import ReviewsPageClient from './reviews-client'
import JsonLd from '@/components/seo/json-ld'
import { getBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
    title: "Guest Reviews & Experiences",
    description: "See what travelers say about their stay at Himalayan Aama and their experience of a comfortable, home-like self-catering stay in Lakeside, Pokhara.",
    alternates: {
        canonical: "https://himalayanaama.com/reviews",
    },
    openGraph: {
        title: "Guest Reviews & Experiences | Himalayan Aama Lakeside Pokhara",
        description: "Read verified Google reviews and authentic feedback from travelers who stayed at Himalayan Aama in Lakeside, Pokhara.",
        url: "https://himalayanaama.com/reviews",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Himalayan Aama Guest Reviews" }],
        type: "website"
    }
}

export default function ReviewsPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Reviews", item: "/reviews" }
    ])

    return (
        <>
            <JsonLd data={breadcrumbSchema} />
            <ReviewsPageClient />
        </>
    )
}
