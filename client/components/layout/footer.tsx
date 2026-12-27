import Link from "next/link"
import { listings } from "@/lib/listings"

const explore = [
  { href: "/apartments", label: "Apartments" },
  { href: "/services", label: "Amenities and BBQ" },
  { href: "/about", label: "Our story" },
  { href: "/reviews", label: "Guest reviews" },
  { href: "/blog", label: "Journal" },
  { href: "/write-for-us", label: "Write for us" },
  { href: "/contact", label: "Contact" },
]

const legal = [
  { href: "/policies", label: "Privacy policy" },
  { href: "/cancellation-policy", label: "Cancellation and refunds" },
  { href: "/terms", label: "Terms of use" },
  { href: "/disclaimer", label: "Disclaimer" },
]

const social = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://youtube.com", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="container-page py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-medium tracking-[-0.02em] text-white">Himalayan Aama</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
              A self-catering one-bedroom apartment on Street No. 10, Lakeside, a short walk from Phewa Lake.
              Your own kitchen, an open yard and a BBQ grill.
            </p>
            <div className="mt-8 space-y-1.5 text-[15px]">
              <a
                href="https://wa.me/9779816685279"
                target="_blank"
                rel="noopener noreferrer"
                className="block tabular text-white hover:text-white/70"
              >
                +977 981 668 5279 <span className="text-white/55">(WhatsApp)</span>
              </a>
              <a href="mailto:info@himalayanaama.com" className="block text-white hover:text-white/70">
                info@himalayanaama.com
              </a>
              <p className="text-white/70">Street No. 10, Lakeside, Pokhara, Nepal</p>
              <p className="pt-3 text-white/70">
                Find us on{" "}
                {listings.map((l, i) => (
                  <span key={l.name}>
                    {i > 0 && " and "}
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {l.name}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>

          <nav className="md:col-span-3 md:col-start-7" aria-label="Explore">
            <p className="text-sm font-semibold text-white">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-3" aria-label="Policies">
            <p className="text-sm font-semibold text-white">Policies</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-night-line pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Himalayan Aama, Pokhara</p>
          <ul className="flex gap-5">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
