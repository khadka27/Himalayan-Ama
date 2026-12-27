import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogDetailClient from './blog-detail-client'
import JsonLd from '@/components/seo/json-ld'
import { getBlog } from '@/lib/api'
import { toBlog } from '@/lib/blog'
import { getBlogPostingSchema, getBreadcrumbSchema, getImageUrl, SITE_NAME, toMetaDescription } from '@/lib/seo'

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const raw = await getBlog((await params).slug)
    if (!raw) notFound()

    const blog = toBlog(raw)
    const description = toMetaDescription(blog.excerpt || blog.subtitle || `Read the latest from the ${SITE_NAME} journal.`)
    const url = `https://himalayanaama.com/blog/${blog.slug}`
    const images = [blog.image_url ? getImageUrl(blog.image_url) : '/og-image.jpg']
    // Leave the site name off when it would push the title past what search results show.
    const fitsSiteName = `${blog.title} | ${SITE_NAME}`.length <= 60

    return {
        title: fitsSiteName ? blog.title : { absolute: blog.title },
        description,
        alternates: { canonical: url },
        openGraph: {
            title: blog.title,
            description,
            url,
            siteName: SITE_NAME,
            images,
            type: 'article',
            publishedTime: blog.created_at,
            authors: [blog.author],
        },
        twitter: { card: 'summary_large_image', title: blog.title, description, images },
    }
}

export default async function Page({ params }: Props) {
    const raw = await getBlog((await params).slug)
    if (!raw) notFound()

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Journal", item: "/blog" },
        { name: raw.title, item: `/blog/${raw.slug}` }
    ])

    return (
        <>
            <JsonLd data={getBlogPostingSchema(raw)} />
            <JsonLd data={breadcrumbSchema} />
            <BlogDetailClient blog={toBlog(raw)} />
        </>
    )
}
