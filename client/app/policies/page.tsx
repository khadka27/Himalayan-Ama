import { Metadata } from 'next'
import PoliciesPageClient from './policies-client'
import JsonLd from '@/components/seo/json-ld'
import { getBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Read the official Privacy Policy for Himalayan Aama self-catering 1BHK apartment in Lakeside, Pokhara. Learn how we collect, protect, and handle your data.",
    alternates: {
        canonical: "https://himalayanaama.com/policies",
    },
    openGraph: {
        title: "Privacy Policy | Himalayan Aama - Lakeside Pokhara",
        description: "Official Privacy Policy and data protection guidelines for guests staying at Himalayan Aama, Pokhara.",
        url: "https://himalayanaama.com/policies",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Himalayan Aama Privacy Policy" }],
        type: "website"
    }
}

export default function PoliciesPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Policies", item: "/policies" }
    ])

    return (
        <>
            <JsonLd data={breadcrumbSchema} />
            <PoliciesPageClient />
        </>
    )
}
