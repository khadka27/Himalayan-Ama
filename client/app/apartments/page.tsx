import { Metadata } from 'next'
import { Suspense } from 'react'
import ApartmentsListingPage from './apartments-listing-client'
import JsonLd from '@/components/seo/json-ld'
import { getApartmentsListSchema, getBreadcrumbSchema, SITE_URL } from '@/lib/seo'
import { emptyIfUnavailable, getPublishedFlats } from '@/lib/api'

export const metadata: Metadata = {
    title: "Luxury Apartments in Lakeside, Pokhara",
    description: "Browse our collection of luxury apartments in Pokhara. Find the perfect residence for your short or long stay at Himalayan Aama.",
    alternates: {
        canonical: "https://himalayanaama.com/apartments",
    },
    openGraph: {
        title: "Luxury Apartments Portfolio | Himalayan Aama Pokhara",
        description: "Self-catering one-bedroom apartments with a kitchen and a BBQ yard in Lakeside, Pokhara.",
        url: "https://himalayanaama.com/apartments",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Luxury Apartments Pokhara" }],
        type: "website"
    }
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    // Reading the query makes this page render per request; prerendered, the list below would be missing from the HTML.
    await searchParams
    const flats = await emptyIfUnavailable(getPublishedFlats())

    const apartmentsCatalogSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Luxury Apartment Portfolio",
        "url": `${SITE_URL}/apartments`,
        "description": "Browse our curated selection of luxury apartments in Pokhara."
    }

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Apartments", item: "/apartments" }
    ])

    return (
        <>
            <JsonLd data={apartmentsCatalogSchema} />
            {flats.length > 0 && <JsonLd data={getApartmentsListSchema(flats)} />}
            <JsonLd data={breadcrumbSchema} />
            <Suspense>
                <ApartmentsListingPage initialFlats={flats} />
            </Suspense>
        </>
    )
}
