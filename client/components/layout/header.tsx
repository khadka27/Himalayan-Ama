"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/apartments", label: "Apartments" },
  { href: "/services", label: "Amenities" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
]

export function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Over a hero photo the header is transparent until the visitor scrolls.
  useEffect(() => {
    if (!overlay) return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [overlay])

  const clear = overlay && !scrolled && !isMobileMenuOpen

  // Close the mobile menu on navigation and lock body scroll while it is open.
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 border-b transition-colors duration-300",
        clear
          ? "border-transparent bg-transparent"
          : "border-hairline bg-paper/95 supports-[backdrop-filter]:bg-paper/90 supports-[backdrop-filter]:backdrop-blur-sm",
      )}
      style={{ top: "var(--banner-height, 0px)" }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2 shrink-0" aria-label="Himalayan Aama, home">
          <span className={cn("font-serif text-[1.35rem] font-medium leading-none tracking-[-0.02em] transition-colors", clear ? "text-white" : "text-ink")}>
            Himalayan Aama
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative px-3 py-2 text-[15px] transition-colors",
                clear
                  ? "text-white/85 hover:text-white"
                  : isActive(link.href)
                    ? "text-ink font-medium after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:bg-accent-600"
                    : "text-ink-2 hover:text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/apartments"
            aria-hidden={clear || undefined}
            tabIndex={clear ? -1 : undefined}
            className={cn(
              "btn-primary hidden h-10 sm:inline-flex",
              clear && "sm:hidden",
            )}
          >
            Check availability
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-md lg:hidden",
              clear ? "text-white hover:bg-white/10" : "text-ink hover:bg-paper-2",
            )}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-hairline bg-paper lg:hidden"
          style={{ top: "calc(var(--banner-height, 0px) + 4rem)" }}
        >
          <nav className="container-page flex flex-col py-4" aria-label="Mobile">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(
                "flex min-h-14 items-center border-b border-hairline font-serif text-2xl",
                pathname === "/" ? "text-accent-700" : "text-ink",
              )}
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center border-b border-hairline font-serif text-2xl",
                  isActive(link.href) ? "text-accent-700" : "text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/apartments" className="btn-primary mt-6 h-12 w-full text-base">
              Check availability
            </Link>
            <a
              href="https://wa.me/9779816685279"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-center text-sm text-ink-2"
            >
              Or message us on WhatsApp: +977 981 668 5279
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
