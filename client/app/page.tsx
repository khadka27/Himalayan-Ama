import { Metadata } from 'next'
import HomePage from './home-client'
import JsonLd from '@/components/seo/json-ld'
import { getLodgingBusinessSchema, getWebsiteSchema, getOrganizationSchema } from '@/lib/seo'
import { emptyIfUnavailable, getPublishedFlats } from '@/lib/api'

export const metadata: Metadata = {
    title: "Himalayan Aama | Luxury Apartment Rentals in Pokhara",
    description: "Experience premium living at Himalayan Aama: luxury apartment rentals in Lakeside, Pokhara, with comfort, style and authentic Nepalese hospitality.",
    alternates: {
        canonical: "https://himalayanaama.com",
    },
    openGraph: {
        title: "Himalayan Aama | Luxury Apartment Rentals in Pokhara",
        description: "Experience premium living at Himalayan Aama. We offer luxury apartment rentals in Lakeside, Pokhara.",
        url: "https://himalayanaama.com",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Himalayan Aama Pokhara" }],
        type: "website"
    }
}

export default async function Page() {
    const flats = await emptyIfUnavailable(getPublishedFlats())
    const lodgingSchema = getLodgingBusinessSchema()
    const websiteSchema = getWebsiteSchema()
    const orgSchema = getOrganizationSchema()

    return (
        <>
            <JsonLd data={lodgingSchema} />
            <JsonLd data={websiteSchema} />
            <JsonLd data={orgSchema} />
            <HomePage initialFlats={flats} />
        </>
    )
}

