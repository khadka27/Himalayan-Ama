import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import ApartmentDetailClient from './apartment-detail-client'
import JsonLd from '@/components/seo/json-ld'
import { getFlat } from '@/lib/api'
import { getApartmentSchema, getBreadcrumbSchema, getOwnPhotos, SITE_NAME, toMetaDescription } from '@/lib/seo'

type Props = {
    params: Promise<{ slug: string }>
    searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const flat = await getFlat(slug)
    if (!flat) notFound()

    const title = `${flat.flatName} in Pokhara`
    const description = toMetaDescription(`Stay at ${flat.flatName}, ${flat.location}. Self-catering, with a kitchen, free Wi-Fi and a BBQ yard, from NPR ${flat.price.toLocaleString("en-IN")} a night.`)
    const url = `https://himalayanaama.com/apartments/${flat._id}`
    const images = [getOwnPhotos(flat.imagesUri)[0] ?? '/og-image.jpg']

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: SITE_NAME, images, type: 'website' },
        twitter: { card: 'summary_large_image', title, description, images },
    }
}

export default async function Page({ params, searchParams }: Props) {
    const [{ slug }] = await Promise.all([params, searchParams])
    const flat = await getFlat(slug)
    if (!flat) notFound()

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Apartments", item: "/apartments" },
        { name: flat.flatName, item: `/apartments/${flat._id}` }
    ])

    return (
        <>
            <JsonLd data={getApartmentSchema(flat)} />
            <JsonLd data={breadcrumbSchema} />
            <Suspense>
                <ApartmentDetailClient key={flat._id} initialFlat={flat} />
            </Suspense>
        </>
    )
}
