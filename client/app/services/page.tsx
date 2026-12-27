import { Metadata } from 'next'
import ServicesPage from './services-client'
import JsonLd from '@/components/seo/json-ld'
import { getBreadcrumbSchema, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
    title: "Services & Amenities in Lakeside Pokhara",
    description: "Amenities at Himalayan Aama, Lakeside Pokhara: free yoga hall access, a complimentary first-day meal, BBQ space, a self-catering kitchen and support.",
    alternates: {
        canonical: "https://himalayanaama.com/services",
    },
    openGraph: {
        title: "Services & Amenities in Lakeside Pokhara | Himalayan Aama",
        description: "Explore free yoga access, BBQ compound, complimentary first-day meal, self-catering kitchen, and maintenance services at Himalayan Aama.",
        url: "https://himalayanaama.com/services",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Himalayan Aama Services & Amenities" }],
        type: "website"
    }
}

export default function Page() {
    const servicesSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Self-catering apartment accommodation",
        "provider": {
            "@type": "LodgingBusiness",
            "name": "Himalayan Aama",
            "url": SITE_URL
        },
        "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Pokhara, Nepal"
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Services & Amenities",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Self-catering apartment stay"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Yoga hall access"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Complimentary first-day meal"
                    }
                }
            ]
        }
    }

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Services", item: "/services" }
    ])

    return (
        <>
            <JsonLd data={servicesSchema} />
            <JsonLd data={breadcrumbSchema} />
            <ServicesPage />
        </>
    )
}
