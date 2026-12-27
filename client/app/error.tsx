"use client"

import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="container-page pb-24 pt-32 sm:pt-40">
        <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl">
          This page didn&apos;t load
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">
          Something went wrong on our side. Try again in a minute, or message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button type="button" onClick={() => window.location.reload()} className="btn-primary h-12 px-6 text-[15px]">
            Try again
          </button>
          <a href="https://wa.me/9779816685279" target="_blank" rel="noopener noreferrer" className="link text-[15px]">
            Message us on WhatsApp
          </a>
          <Link href="/" className="link text-[15px]">
            Home page
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
