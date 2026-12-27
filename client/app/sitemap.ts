import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { emptyIfUnavailable, getPublishedBlogs, getPublishedFlats } from '@/lib/api'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_URL

    // A build may run without the API. Afterwards let a failure throw, so the last good sitemap stays
    // up instead of one with every apartment and article missing.
    const building = process.env.NEXT_PHASE === 'phase-production-build'
    const [blogs, flats] = await Promise.all([
        building ? emptyIfUnavailable(getPublishedBlogs()) : getPublishedBlogs(),
        building ? emptyIfUnavailable(getPublishedFlats()) : getPublishedFlats(),
    ])

    const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => ({
        url: `${baseUrl}/blog/${blog.slug}`,
        lastModified: blog.updatedAt || blog.publishDate,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    const flatEntries: MetadataRoute.Sitemap = flats.map((flat) => ({
        url: `${baseUrl}/apartments/${flat._id}`,
        lastModified: flat.updatedAt || flat.createdAt,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/apartments`,
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blog`,
            changeFrequency: 'daily',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/services`,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/reviews`,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/policies`,
            changeFrequency: 'monthly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/disclaimer`,
            changeFrequency: 'monthly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms`,
            changeFrequency: 'monthly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/cancellation-policy`,
            changeFrequency: 'monthly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/write-for-us`,
            changeFrequency: 'monthly',
            priority: 0.5,
        },
    ]

    return [
        ...staticRoutes,
        ...flatEntries,
        ...blogEntries,
    ]
}
