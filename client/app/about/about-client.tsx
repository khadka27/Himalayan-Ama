"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Check, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Hero from "@/components/hero"
import { useApp } from "@/context/AppContext"

export default function AboutPageClient() {
  const { hosts, isLoadingHosts } = useApp()
  const [selectedHost, setSelectedHost] = useState<any | null>(null)
  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000"

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedHost(null)
      }
    }
    if (selectedHost) {
      window.addEventListener("keydown", handleKeyDown)
    }
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedHost])

  const features = [
    "Prime location in Lakeside, Pokhara",
    "Fully furnished 1BHK apartment for a private stay",
    "Self-catering kitchen with essential utensils",
    "BBQ-friendly open compound for outdoor relaxation",
    "Peaceful and private environment near Phewa Lake",
    "Ideal for couples, small families, and long-term stays",
  ]

  const commitments = [
    { title: "Clean, every stay", desc: "High standards of cleanliness and hygiene for every stay." },
    { title: "Clear booking", desc: "Clear communication from the first message, and no hidden fees." },
    { title: "Quiet and safe", desc: "A quiet, safe and restful place to come back to every evening." },
    { title: "Nepali hospitality", desc: "Genuine Nepali hospitality. Our guests are treated like family." },
  ]

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <Hero
        title="About Himalayan Aama"
        description="A home away from home in Lakeside, Pokhara, since 2020."
        image="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop"
        imageAlt="Snow peaks of the Himalaya above a hillside stupa"
      />

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-4">Welcome</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-2 lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink">
              Himalayan Aama is a peaceful self-catering 1BHK apartment in Lakeside, Pokhara, made for travelers who
              want comfort, privacy and a home-like stay instead of a hotel room.
            </p>
            <p>
              It is a short walk from Phewa Lake. Guests relax, cook their own meals, have a BBQ in the open compound
              and explore Pokhara at their own pace. Couples, small families, digital nomads and anyone after a quiet
              stay will feel at home.
            </p>
            <p>
              You get a fully furnished apartment with a kitchen, utensils, a fridge, a living space, a bedroom, a
              bathroom and an outdoor BBQ area. Everything you need for a self-cooking stay in Pokhara is provided.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-y border-hairline bg-paper-2 py-16 md:py-24">
        <div className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="frame relative aspect-[4/5] lg:col-span-5">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
              alt="Living space at Himalayan Aama"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="h-section">Our story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-2">
              <p>
                We opened in 2020 with a simple idea: give travelers a peaceful, private, self-catering place to stay
                in Lakeside.
              </p>
              <p>
                Guests kept telling us they wanted more freedom than a hotel room. Space to relax, cook their own
                meals and see Pokhara at their own pace.
              </p>
              <p>
                <em className="font-serif text-xl not-italic text-ink">Aama</em> means mother in Nepali. It stands
                for warmth and care, and that is how we want every guest to feel while they stay with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-16 md:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">What you get</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              A bedroom, a living area, a working kitchen and a clean bathroom. Bring groceries and live like a local.
            </p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {features.map((feature) => (
              <li key={feature} className="flex gap-4 border-b border-hairline py-4 text-lg text-ink first:border-t">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <figure className="container-page mt-16 md:mt-24">
          <blockquote className="max-w-4xl font-serif text-2xl leading-snug text-ink sm:text-3xl">
            &ldquo;You can see Phewa Lake and the Lakeside streets from the apartment. It isn&apos;t a hotel room.
            It&apos;s your own place in Pokhara, where you can cook, relax and live like a local.&rdquo;
          </blockquote>
        </figure>
      </section>

      {/* Commitments */}
      <section className="border-t border-hairline bg-paper-2 py-16 md:py-24">
        <div className="container-page">
          <h2 className="h-section">What we promise</h2>
          <dl className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {commitments.map((item, i) => (
              <div key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-hairline py-6">
                <span className="font-serif text-lg text-accent-700 tabular">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <dt className="font-serif text-xl font-medium">{item.title}</dt>
                  <dd className="mt-1.5 text-[17px] leading-relaxed text-ink-2">{item.desc}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Live like a local */}
      <section className="py-16 md:py-24">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="h-section">Lakeside, like a local</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              Buy vegetables at the local market, cook what you like, light the BBQ in the evening and walk down to
              Phewa Lake whenever you want. Pokhara is better without a schedule.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/apartments" className="btn-primary h-12 px-6 text-[15px]">
                Check availability
              </Link>
              <Link href="/services" className="link text-[15px]">
                See amenities
              </Link>
            </div>
          </div>
          <div className="frame relative aspect-[4/3] lg:col-span-6">
            <Image
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop"
              alt="A bright, furnished apartment living room"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Hosts */}
      <section className="border-t border-hairline py-16 md:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <h2 className="h-section lg:col-span-6">Your hosts</h2>
            <p className="text-lg leading-relaxed text-ink-2 lg:col-span-6">
              We are locals who love sharing Pokhara with our guests. Ask us where to eat or which trail to take.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {isLoadingHosts ? (
              [1, 2, 3].map((n) => (
                <li key={n} className="animate-pulse" aria-hidden>
                  <div className="aspect-[4/5] rounded-md bg-paper-2" />
                  <div className="mt-4 h-6 w-1/2 rounded-sm bg-paper-2" />
                  <div className="mt-2 h-4 w-1/3 rounded-sm bg-paper-2" />
                </li>
              ))
            ) : hosts && hosts.length > 0 ? (
              hosts.map((host: any) => {
                const imageSrc = host.imageUri
                  ? (host.imageUri.startsWith("http") ? host.imageUri : `${BACKEND}/images/${host.imageUri}`)
                  : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"

                const paragraphs = Array.isArray(host.bioParagraphs) && host.bioParagraphs.length > 0
                  ? host.bioParagraphs
                  : (host.bio ? [host.bio] : [])

                return (
                  <li key={host._id || host.hostName}>
                    <button type="button" onClick={() => setSelectedHost(host)} className="group block w-full text-left">
                      <div className="frame relative aspect-[4/5]">
                        <Image
                          src={imageSrc}
                          alt={host.hostName}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-medium group-hover:text-accent-700">{host.hostName}</h3>
                      {host.profession && <p className="mt-0.5 text-[15px] text-ink-3">{host.profession}</p>}
                      {(host.quote || paragraphs[0]) && (
                        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink-2">
                          {host.quote ? <>&ldquo;{host.quote}&rdquo;</> : paragraphs[0]}
                        </p>
                      )}
                      <span className="link mt-3 inline-block text-[15px]">Read {host.hostName.split(" ")[0]}&apos;s story</span>
                    </button>
                  </li>
                )
              })
            ) : (
              <li className="col-span-full border-y border-hairline py-10 text-ink-2">Host profiles are coming soon.</li>
            )}
          </ul>
        </div>
      </section>

      {/* Host Detail Modal */}
      {selectedHost && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink/60 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedHost.hostName}
          onClick={() => setSelectedHost(null)}
        >
          <div
            className="my-auto flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-md border border-hairline bg-paper shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Image Header */}
            <div className="relative h-64 sm:h-72 w-full shrink-0 overflow-hidden">
              <Image
                src={selectedHost.imageUri ? (selectedHost.imageUri.startsWith("http") ? selectedHost.imageUri : `${BACKEND}/images/${selectedHost.imageUri}`) : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"}
                alt={selectedHost.hostName}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              
              <button
                onClick={() => setSelectedHost(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-md bg-paper text-ink hover:bg-paper-2"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                {selectedHost.profession && (
                  <p className="text-sm text-white/85">{selectedHost.profession}</p>
                )}
                <h3 className="font-serif text-3xl font-medium !text-white">{selectedHost.hostName}</h3>
                {selectedHost.hospitalityBadge && (
                  <p className="text-sm text-white/85">{selectedHost.hospitalityBadge}</p>
                )}
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar flex-1">
              {selectedHost.quote && (
                <blockquote className="font-serif text-xl leading-snug text-ink">
                  &ldquo;{selectedHost.quote}&rdquo;
                </blockquote>
              )}

              {((Array.isArray(selectedHost.bioParagraphs) && selectedHost.bioParagraphs.length > 0) || selectedHost.bio) && (
                <div className="space-y-4 text-[17px] leading-relaxed text-ink-2">
                  {Array.isArray(selectedHost.bioParagraphs) && selectedHost.bioParagraphs.length > 0 ? (
                    selectedHost.bioParagraphs.map((paragraph: string, idx: number) => (
                      <p key={idx}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{selectedHost.bio}</p>
                  )}
                </div>
              )}

              {selectedHost.languages && (
                <div className="border-t border-hairline pt-4 text-[15px]">
                  <span className="text-ink-3">Speaks </span>
                  <span className="text-ink">
                    {Array.isArray(selectedHost.languages) ? selectedHost.languages.join(", ") : selectedHost.languages}
                  </span>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end border-t border-hairline px-6 py-4 sm:px-8">
              <button type="button" onClick={() => setSelectedHost(null)} className="btn-quiet">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
