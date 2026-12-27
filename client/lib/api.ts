import { cache } from "react"
import type { Flat } from "@/context/AppContext"
import type { RawBlog } from "./blog"
import { BACKEND_URL } from "./seo"

// Server-side reads of the public API, so pages arrive with their content already in the HTML.

const REVALIDATE_SECONDS = 60

function get(path: string) {
    return fetch(`${BACKEND_URL}${path}`, {
        headers: { "ngrok-skip-browser-warning": "true" },
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(10_000),
    })
}

async function getList<T>(path: string, key: string): Promise<T[]> {
    const res = await get(path)
    const data = res.ok ? await res.json() : null
    if (!data?.success || !Array.isArray(data[key])) throw new Error(`GET ${path} failed (${res.status})`)
    return data[key]
}

export const getPublishedFlats = cache(() => getList<Flat>("/api/v1/flats/published", "flats"))
export const getPublishedBlogs = cache(() => getList<RawBlog>("/api/v1/blog/getPublishedBlogs", "blogs"))

/** For pages that can still load the list in the browser when the API is unreachable (e.g. during a build). */
export async function emptyIfUnavailable<T>(list: Promise<T[]>): Promise<T[]> {
    try {
        return await list
    } catch (error) {
        console.error(error)
        return []
    }
}

/** The apartment, or null if it doesn't exist or isn't published. Throws if the API is failing. */
export const getFlat = cache(async (id: string): Promise<Flat | null> => {
    if (!/^[a-f\d]{24}$/i.test(id)) return null
    const path = `/api/v1/flats/${id}`
    const res = await get(path)
    const data = await res.json().catch(() => null)
    if (data?.success && data.flat) return data.flat.isActive ? data.flat : null
    // The API also answers 404 when its database is down; only this message means the apartment is gone.
    if (res.status === 404 && data?.message === "Flat not found") return null
    throw new Error(`GET ${path} failed (${res.status})`)
})

/** The article, or null if it doesn't exist or isn't published. Throws if the API is failing. */
export const getBlog = cache(async (slug: string): Promise<RawBlog | null> => {
    const path = `/api/v1/blog/getBlog?slug=${encodeURIComponent(slug)}`
    const res = await get(path)
    if (res.status === 404) return null
    const data = res.ok ? await res.json() : null
    if (!data?.success || !data.blog) throw new Error(`GET ${path} failed (${res.status})`)
    return data.blog
})
