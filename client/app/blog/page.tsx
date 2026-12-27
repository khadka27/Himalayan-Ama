import { Metadata } from 'next'
import BlogListingPage from './blog-listing-client'
import JsonLd from '@/components/seo/json-ld'
import { getBreadcrumbSchema, SITE_URL } from '@/lib/seo'
import { emptyIfUnavailable, getPublishedBlogs } from '@/lib/api'
import { toBlogSummary } from '@/lib/blog'

export const metadata: Metadata = {
    title: "Journal: Pokhara Stories & Travel Guides",
    description: "Read our journal for travel guides, stories from Pokhara, and insights into luxury living in Nepal. Stay updated with Himalayan Aama.",
    alternates: {
        canonical: "https://himalayanaama.com/blog",
    },
    openGraph: {
        title: "Journal & Travel Stories | Himalayan Aama Pokhara",
        description: "Travel guides, Pokhara living insights, and local Nepal recommendations from Himalayan Aama.",
        url: "https://himalayanaama.com/blog",
        siteName: "Himalayan Aama",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Himalayan Aama Journal" }],
        type: "website"
    }
}

export default async function Page() {
    const blogs = await emptyIfUnavailable(getPublishedBlogs())

    const blogCatalogSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Himalayan Aama Journal",
        "url": `${SITE_URL}/blog`,
        "description": "Travel guides, local stories, and insights into luxury living in Pokhara, Nepal."
    }

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Journal", item: "/blog" }
    ])

    return (
        <>
            <JsonLd data={blogCatalogSchema} />
            <JsonLd data={breadcrumbSchema} />
            <BlogListingPage initialBlogs={blogs.map(toBlogSummary)} />
        </>
    )
}
