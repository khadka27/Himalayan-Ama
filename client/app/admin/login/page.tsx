"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"
import { toast } from "sonner"
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react"

import axiosInstance from "@/services/axios-instance"

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      setLoading(true)
      const { data } = await axiosInstance.post("/api/v1/auth/login", { email, password })

      if (data.success || data.status) {
        if (data.token) Cookies.set("auth_token", data.token, { expires: 7, sameSite: "strict", secure: window.location.protocol === "https:" })
        toast.success("Welcome back")
        router.push("/admin/dashboard")
      } else {
        // Keep the email; only clear the password.
        setPassword("")
        setError(data.message || "That email and password don't match.")
      }
    } catch (err) {
      setError((err as Error).message || "Couldn't reach the server. Is it running?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-paper lg:grid-cols-2">
      {/* Form */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" className="inline-flex items-center gap-1.5 self-start text-sm text-ink-2 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to website
        </Link>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <p className="font-serif text-2xl font-medium text-ink">Himalayan Aama</p>
          <h1 className="mt-8 font-serif text-4xl font-medium tracking-[-0.02em] text-ink">Sign in</h1>
          <p className="mt-2 text-[15px] text-ink-2">Manage bookings, apartments and the website.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="email" className="label">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="label">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-ink-3 hover:bg-paper-2 hover:text-ink"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading || !email || !password} className="btn-primary h-12 w-full text-[15px]">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-ink-3">Staff only. Ask the owner if you need an account.</p>
      </div>

      {/* Photo */}
      <div className="relative hidden bg-night lg:block">
        <Image
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/85 to-transparent" />
        <p className="absolute bottom-10 left-10 right-10 font-serif text-3xl leading-snug !text-white">
          &ldquo;Felt a motherly home away from the home.&rdquo;
          <span className="mt-3 block font-sans text-sm text-white/70">A guest, on Google</span>
        </p>
      </div>
    </div>
  )
}
