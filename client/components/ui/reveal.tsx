"use client"

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface RevealProps {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Animate direct children one after another instead of the block as a whole. */
  stagger?: boolean
  /** Vertical travel in px. Keep it small. */
  y?: number
  delay?: number
}

/**
 * Scroll-triggered reveal used across the site.
 * - Content is visible by default; GSAP only hides it once JS runs (no flash for no-JS / crawlers).
 * - Plays once, as the block enters the lower 15% of the viewport.
 * - Skipped entirely when the visitor prefers reduced motion.
 */
export function Reveal({ children, as: Tag = "div", className, stagger = false, y = 24, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger ? Array.from(el.children) : el
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.7,
        delay,
        ease: "power2.out",
        stagger: stagger ? 0.08 : 0,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      })
    })

    return () => mm.revert()
  }, [stagger, y, delay])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
