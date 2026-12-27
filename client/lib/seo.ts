import { listings } from "@/lib/listings";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://himalayanaama.com";
export const SITE_NAME = "Himalayan Aama";
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";

export interface FlatItem {
    _id?: string;
    slug?: string;
    flatName?: string;
    description?: string;
    imagesUri?: string[];
    location?: string;
    bedrooms?: number;
    rooms?: number;
    price?: number | string;
    rate?: number | string;
    currency?: string;
}

export interface BlogItem {
    _id?: string;
    slug?: string;
    title?: string;
    shortDescription?: string;
    subtitle?: string;
    bannerImageURI?: string;
    publishDate?: string;
    createdAt?: string;
    updatedAt?: string;
    author?: string | { authorName?: string };
}

/** Shortens text to what search engines show for a description (160 characters), ending on a whole word. */
export function toMetaDescription(text: string, max = 160): string {
    const clean = text.replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max); // one more than fits, so a word ending exactly at the limit survives
    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\u2013\u2014-]+$/, "")}…`;
}

export function getImageUrl(path?: string): string {
    if (!path) return `${SITE_URL}/og-image.jpg`;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${BACKEND_URL}/images/${path}`;
}

/** Photos of our own places only: stock pictures must not be presented to search engines as the apartment. */
export function getOwnPhotos(paths?: string[]): string[] {
    return (paths || []).map(getImageUrl).filter((url) => !url.startsWith("https://images.unsplash.com/"));
}

export function getLodgingBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "LodgingBusiness",
        "@id": `${SITE_URL}/#lodging`,
        "name": SITE_NAME,
        "alternateName": ["Himalayan Aama Apartment", "Himalayan Ama"],
        "description": "Experience luxury living at Himalayan Aama. We offer premium apartment rentals in Lakeside, Pokhara, providing comfort, style, and authentic Nepalese hospitality.",
        "url": SITE_URL,
        "telephone": "+977-9816685279",
        "email": "info@himalayanaama.com",
        "logo": `${SITE_URL}/android-chrome-512x512.png`,
        "image": `${SITE_URL}/og-image.jpg`,
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Street No. 10, Lakeside",
            "addressLocality": "Pokhara",
            "addressRegion": "Gandaki Province",
            "postalCode": "33700",
            "addressCountry": "NP"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 28.2297043,
            "longitude": 83.9399961
        },
        "hasMap": "https://www.google.com/maps?cid=17690292121393195745",
        "sameAs": listings.map((l) => l.url),
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
        },
        "amenityFeature": [
            { "@type": "LocationFeatureSpecification", "name": "Free Wi-Fi", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Kitchen", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "BBQ yard", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Yoga hall access", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Hot shower", "value": true }
        ]
    };
}

export function getWebsiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": SITE_NAME,
        "description": "Luxury Apartment Rentals in Pokhara, Nepal",
        "publisher": {
            "@type": "Organization",
            "name": SITE_NAME,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/android-chrome-512x512.png`
            }
        }
    };
}

export function getOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": SITE_NAME,
        "url": SITE_URL,
        "logo": `${SITE_URL}/android-chrome-512x512.png`,
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+977-9816685279",
            "contactType": "customer service",
            "areaServed": "NP",
            "availableLanguage": ["English", "Nepali"]
        }
    };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.item.startsWith("http") ? item.item : `${SITE_URL}${item.item}`
        }))
    };
}

export function getApartmentSchema(flat: FlatItem) {
    if (!flat) return null;
    const images = getOwnPhotos(flat.imagesUri);
    const price = flat.price ?? flat.rate;

    return {
        "@context": "https://schema.org",
        "@type": ["Accommodation", "Product"],
        "@id": `${SITE_URL}/apartments/${flat._id || flat.slug || ''}#apartment`,
        "name": flat.flatName || "Luxury Apartment",
        "description": flat.description || `Luxury apartment ${flat.flatName || ''} in Pokhara.`,
        ...(images.length > 0 && { "image": images }),
        "url": `${SITE_URL}/apartments/${flat._id || flat.slug || ''}`,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": flat.location,
            "addressLocality": "Pokhara",
            "addressRegion": "Gandaki Province",
            "addressCountry": "NP"
        },
        "numberOfRooms": flat.bedrooms || flat.rooms || 1,
        ...(price != null && { "offers": {
            "@type": "Offer",
            "price": price,
            "priceCurrency": flat.currency || "NPR",
            "availability": "https://schema.org/InStock",
            "url": `${SITE_URL}/apartments/${flat._id || flat.slug || ''}`
        } })
    };
}

export function getApartmentsListSchema(flats: FlatItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Luxury Apartments Portfolio",
        "description": "Collection of luxury residences and apartments in Lakeside, Pokhara by Himalayan Aama.",
        "itemListElement": (flats || []).map((flat, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": flat.flatName || "Luxury Residence",
            "url": `${SITE_URL}/apartments/${flat._id}`
        }))
    };
}

export function getBlogPostingSchema(blog: BlogItem) {
    if (!blog) return null;
    const images = blog.bannerImageURI ? getOwnPhotos([blog.bannerImageURI]) : [];

    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${blog.slug || ''}#article`,
        "headline": blog.title || "Article",
        "description": blog.shortDescription || blog.subtitle || blog.title,
        ...(images.length > 0 && { "image": images }),
        "datePublished": blog.publishDate || blog.createdAt,
        "dateModified": blog.updatedAt || blog.publishDate || blog.createdAt,
        "author": {
            "@type": "Person",
            "name": (typeof blog.author === "string" ? blog.author : blog.author?.authorName) || "Himalayan Aama Team"
        },
        "publisher": {
            "@type": "Organization",
            "name": SITE_NAME,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/android-chrome-512x512.png`
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `${SITE_URL}/blog/${blog.slug || ''}`
        }
    };
}

export function getBlogListSchema(blogs: BlogItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Himalayan Aama Journal",
        "description": "Travel guides, local stories, and insights into luxury living in Pokhara, Nepal.",
        "url": `${SITE_URL}/blog`,
        "blogPost": (blogs || []).map(blog => getBlogPostingSchema(blog))
    };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };
}
