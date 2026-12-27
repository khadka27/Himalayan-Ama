import React from "react"
import Image from "next/image"
import { Reveal } from "@/components/ui/reveal"

/**
 * Page header used by every inner page.
 * Left-aligned title and lede on paper, then (optionally) a framed photo strip.
 * `badge` and `isReview` are accepted for backwards compatibility and ignored:
 * the heading leads, with no eyebrow above it.
 */
export default function Hero({
  title,
  description,
  image,
  imageAlt = "",
}: {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: string
  isReview?: boolean
  image?: string
  imageAlt?: string
}) {
  return (
    <section className="border-b border-hairline bg-paper pt-24 sm:pt-28">
      <div className="container-page pb-10 sm:pb-14">
        <Reveal stagger className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-ink sm:text-5xl lg:col-span-7 lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="text-lg leading-relaxed text-ink-2 lg:col-span-5 lg:pb-2">{description}</p>
          )}
        </Reveal>
      </div>
      {image && (
        <div className="container-page pb-10 sm:pb-14">
          <Reveal delay={0.15} className="frame relative aspect-[16/7] sm:aspect-[16/6]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
          </Reveal>
        </div>
      )}
    </section>
  )
}
