import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const links = [
  { href: "/apartments", label: "Apartments" },
  { href: "/services", label: "Amenities" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="container-page pb-24 pt-32 sm:pt-40">
        <p className="text-[15px] text-ink-3 tabular">Error 404</p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl">
          This page has wandered off the trail
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">
          The link may be old, or the page has moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/" className="btn-primary h-12 px-6 text-[15px]">
            Back to the home page
          </Link>
          <Link href="/contact" className="link text-[15px]">
            Tell us what you were looking for
          </Link>
        </div>
        <ul className="mt-16 max-w-xl border-t border-hairline">
          {links.map((l) => (
            <li key={l.href} className="border-b border-hairline">
              <Link href={l.href} className="flex min-h-12 items-center font-serif text-xl text-ink hover:text-accent-700">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </div>
  )
}
