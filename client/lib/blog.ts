export interface BlogSection {
    heading: string
    paragraph: string
}

/** A blog post as the API returns it. */
export interface RawBlog {
    _id: string
    slug: string
    title: string
    subtitle?: string
    description?: string
    shortDescription?: string
    excerpt?: string
    author?: string | { authorName?: string }
    content?: string | BlogSection[]
    conclusion?: string
    bannerImageURI?: string
    category?: string
    publishDate?: string
    createdAt?: string
    updatedAt?: string
}

export interface BlogSummary {
    id: string
    slug: string
    title: string
    excerpt: string
    author: string
    image_url?: string
    category?: string
    created_at?: string
    read_time: string
}

export interface Blog extends BlogSummary {
    subtitle: string
    description: string
    content: BlogSection[]
    conclusion: string
}

export function toBlogSummary(raw: RawBlog): BlogSummary {
    return {
        id: raw._id,
        slug: raw.slug,
        title: raw.title,
        excerpt: raw.shortDescription || raw.excerpt || "",
        author: (typeof raw.author === "string" ? raw.author : raw.author?.authorName) || "Himalayan Aama",
        image_url: raw.bannerImageURI,
        category: raw.category,
        created_at: raw.publishDate || raw.createdAt,
        read_time: "5 Min Read", // Placeholder
    }
}

function parseContent(content: RawBlog["content"]): BlogSection[] {
    if (typeof content !== "string") return content ?? []
    try {
        const parsed = JSON.parse(content)
        return Array.isArray(parsed) ? parsed : []
    } catch (e) {
        console.error("Failed to parse content", e)
        return []
    }
}

export function toBlog(raw: RawBlog): Blog {
    return {
        ...toBlogSummary(raw),
        subtitle: raw.subtitle || "",
        description: raw.description || raw.shortDescription || "",
        content: parseContent(raw.content),
        conclusion: raw.conclusion || "",
    }
}

/** Dates are shown in Nepal time so the server and every visitor's browser render the same day. */
export function formatBlogDate(date: string, month: "short" | "long") {
    return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "Asia/Kathmandu" })
}
