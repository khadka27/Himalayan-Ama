"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BlogGridSkeleton } from "@/components/skeletons/blog-card-skeleton";
import axiosInstance from "@/services/axios-instance";
import { formatBlogDate, toBlogSummary, type BlogSummary } from "@/lib/blog";
import { toast } from "sonner";
import Hero from "@/components/hero";
import { Reveal } from "@/components/ui/reveal";

export default function BlogPage({ initialBlogs }: { initialBlogs: BlogSummary[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [blogs, setBlogs] = useState<BlogSummary[]>(initialBlogs);
  const [isLoading, setIsLoading] = useState(initialBlogs.length === 0);

  // Only needed when the server had no articles to render (e.g. the API was down).
  useEffect(() => {
    if (initialBlogs.length > 0) return;
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);
        const { data } = await axiosInstance.get("/api/v1/blog/getPublishedBlogs");

        if (typeof data === "object" && data !== null && data.success && Array.isArray(data.blogs)) {
          setBlogs(data.blogs.map(toBlogSummary));
        } else {
          console.warn("Backend API returned non-JSON or invalid format.");
          setBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        toast.info(`Error fetching blogs`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, [initialBlogs]);

  const filteredPosts = blogs.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedCategory === "all") return matchesSearch;
    return matchesSearch && post.category?.toLowerCase() === selectedCategory.toLowerCase();
  });

  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:4000";
  const categories = ["All", "Living", "Travel", "Lifestyle", "Local Guide"];
  const chip = (active: boolean) =>
    `h-10 shrink-0 rounded-md border px-4 text-sm font-medium transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-ink/15 text-ink-2 hover:border-ink/35 hover:text-ink"
    }`;

  const renderContent = () => {
    if (isLoading) return <BlogGridSkeleton />;

    if (filteredPosts.length === 0) {
      return (
        <div className="border-y border-hairline py-12">
          <p className="text-lg text-ink">No articles match that search.</p>
          <button
            type="button"
            className="link mt-2 text-[15px]"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
          >
            Clear filters
          </button>
        </div>
      );
    }

    return (
      <Reveal as="ul" stagger className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => {
          const blogImage = post.image_url
            ? (post.image_url.startsWith("http") ? post.image_url : `${BACKEND}/images/${post.image_url}`)
            : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop";

          return (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="frame relative aspect-[3/2]">
                  <Image
                    src={blogImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-sm text-ink-3">
                  {post.category && <span className="text-accent-700">{post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>}
                  {post.category && " · "}
                  {post.read_time || "5 min read"}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink group-hover:text-accent-700">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{post.excerpt}</p>
                <p className="mt-4 text-sm text-ink-3">
                  {post.author}
                  {post.created_at &&
                    ` · ${formatBlogDate(post.created_at, "short")}`}
                </p>
              </Link>
            </li>
          );
        })}
      </Reveal>
    );
  };

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <Hero
        title="Journal"
        description="Stories, local guides and practical tips for travelers in Pokhara and Nepal."
      />

      <section className="py-10 md:py-14">
        <div className="container-page">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles"
                className="field pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
              {categories.map((cat) => {
                const value = cat === "All" ? "all" : cat.toLowerCase();
                return (
                  <button key={cat} type="button" aria-pressed={selectedCategory === value} onClick={() => setSelectedCategory(value)} className={chip(selectedCategory === value)}>
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 pb-10 md:pb-16">{renderContent()}</div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
