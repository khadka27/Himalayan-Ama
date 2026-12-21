"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowLeft, Facebook, Twitter, LinkIcon } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { toast } from "sonner"
import Image from "next/image"
import Link from "next/link"
import { BlogDetailSkeleton } from "@/components/skeletons/blog-detail-skeleton"
import axiosInstance from "@/services/axios-instance"

interface BlogContent {
  heading: string
  paragraph: string
}

interface Blog {
  id: number
  title: string
  subtitle: string
  description: string
  excerpt: string
  author: string
  content: BlogContent[]
  conclusion: string
  is_active: boolean
  slug: string
  image_url?: string
  category?: string
  created_at?: string
  read_time?: string
}

export default function BlogDetailPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string

  const [blog, setBlog] = useState<Blog | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setIsLoading(true)
        const { data } = await axiosInstance.get(`/api/v1/blog/getBlog?slug=${slug}`)
        if (data.success && data.blog) {
          const backendBlog = data.blog;
          let content = [];
          try {
            content = typeof backendBlog.content === 'string'
              ? JSON.parse(backendBlog.content)
              : backendBlog.content;
          } catch (e) {
            console.error("Failed to parse content", e);
            content = [];
          }

          const mappedBlog: Blog = {
            id: backendBlog._id,
            title: backendBlog.title,
            subtitle: backendBlog.subtitle || "",
            description: backendBlog.description || backendBlog.shortDescription || "",
            excerpt: backendBlog.shortDescription || backendBlog.excerpt || "",
            author: typeof backendBlog.author === 'string' ? backendBlog.author : (backendBlog.author?.authorName || "Himalayan Aama"),
            content: content,
            conclusion: backendBlog.conclusion || "",
            is_active: backendBlog.isActive,
            slug: backendBlog.slug,
            image_url: backendBlog.bannerImageURI,
            category: backendBlog.category,
            created_at: backendBlog.publishDate || backendBlog.createdAt,
            read_time: "5 Min Read" // Placeholder
          };
          setBlog(mappedBlog)
        }
      } catch (error) {
        console.error("Error fetching blog:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (slug) {
      fetchBlog()
    }
  }, [slug, router])

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <BlogDetailSkeleton />
        <Footer />
      </div>
    )
  }

  if (!blog) {
    return null
  }

  const calculateReadTime = () => {
    if (blog.read_time) return blog.read_time
    const totalWords = blog.content.reduce((acc, section) => {
      return acc + section.heading.split(" ").length + section.paragraph.split(" ").length
    }, 0)
    const minutes = Math.ceil(totalWords / 200)
    return `${minutes} min read`
  }

  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:4000";
  const blogImage = blog.image_url
    ? (blog.image_url.startsWith("http") ? blog.image_url : `${BACKEND}/images/${blog.image_url}`)
    : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop";

  const shareUrl = typeof window !== "undefined" ? window.location.href : ""
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast.success("Link copied")
    } catch {
      toast.error("Couldn't copy the link")
    }
  }
  const published = blog.created_at
    ? new Date(blog.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      {/* Article header */}
      <header className="pt-24 sm:pt-28">
        <div className="container-page">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Journal
          </Link>
          <Reveal stagger className="mt-6 max-w-4xl">
            {blog.category && (
              <p className="text-[15px] text-accent-700">{blog.category.charAt(0).toUpperCase() + blog.category.slice(1)}</p>
            )}
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              {blog.title}
            </h1>
            <p className="mt-5 text-[15px] text-ink-3">
              By <span className="text-ink">{blog.author}</span>
              {published && ` · ${published}`} · {calculateReadTime()}
            </p>
          </Reveal>
          <div className="frame relative mt-10 aspect-[16/9] sm:aspect-[16/7]">
            <Image src={blogImage} alt="" fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
          </div>
        </div>
      </header>

      {/* Body */}
      <section className="py-14 md:py-20">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {blog.subtitle && (
              <p className="font-serif text-2xl leading-snug text-ink sm:text-[1.75rem]">{blog.subtitle}</p>
            )}
            {blog.description && (
              <p className="mt-6 text-xl leading-relaxed text-ink-2">{blog.description}</p>
            )}

            <div className="mt-12 space-y-12">
              {blog.content.map((section, index) => (
                <section key={index} id={`section-${index + 1}`} className="scroll-mt-24">
                  <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.02em]">{section.heading}</h2>
                  <p className="mt-4 whitespace-pre-line text-lg leading-[1.75] text-ink-2">{section.paragraph}</p>
                </section>
              ))}
            </div>

            {blog.conclusion && (
              <div className="mt-14 border-t border-hairline pt-8">
                <h2 className="font-serif text-2xl font-medium">In short</h2>
                <p className="mt-3 whitespace-pre-line text-lg leading-[1.75] text-ink-2">{blog.conclusion}</p>
              </div>
            )}

            <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
              <span className="mr-2 text-sm text-ink-3">Share</span>
              <a className="btn-quiet h-10 px-3" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} aria-label="Share on Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a className="btn-quiet h-10 px-3" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(blog.title)}`} aria-label="Share on X">
                <Twitter className="h-4 w-4" />
              </a>
              <button type="button" className="btn-quiet h-10 px-3" onClick={copyLink}>
                <LinkIcon className="h-4 w-4" /> Copy link
              </button>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-24">
              {blog.content.length > 1 && (
                <nav aria-label="In this article">
                  <p className="text-sm font-semibold text-ink">In this article</p>
                  <ol className="mt-3 border-t border-hairline">
                    {blog.content.map((section, index) => (
                      <li key={index} className="border-b border-hairline">
                        <a href={`#section-${index + 1}`} className="flex gap-3 py-3 text-[15px] text-ink-2 hover:text-ink">
                          <span className="text-ink-3 tabular">{String(index + 1).padStart(2, "0")}</span>
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-md bg-paper-2 p-6">
                <p className="font-serif text-2xl font-medium leading-snug">Stay in Lakeside</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Self-catering apartments a short walk from Phewa Lake, with a kitchen and a BBQ yard.
                </p>
                <Link href="/apartments" className="btn-primary mt-5 w-full">
                  See apartments
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  )
}
