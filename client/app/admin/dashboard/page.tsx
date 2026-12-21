"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Cookies from "js-cookie"
import { differenceInCalendarDays, format, formatDistanceToNowStrict, isAfter, startOfDay } from "date-fns"
import { Bar } from "react-chartjs-2"
import { BarElement, CategoryScale, Chart as ChartJS, LinearScale, Tooltip } from "chart.js"
import { ArrowRight, BedDouble, CalendarCheck, Clock, ExternalLink, Inbox, MessageSquare, Star, Wallet } from "lucide-react"

import axiosInstance from "@/services/axios-instance"
import { AdminPage, AdminPageHeader, Badge, EmptyState, Panel, PanelHeader, StatCard, formatRs } from "@/components/admin/ui"

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

interface Booking {
  _id: string
  userName: string
  email: string
  phone?: string
  startDate: string
  endDate: string
  participants?: number
  isVerified: boolean
  status: string
  createdAt?: string
  flat?: { flatName: string; price: number }
}
interface Inquiry {
  _id: string
  name: string
  email: string
  flat: string
  message: string
  createdAt: string
}
interface Review {
  _id: string
  isPublished: boolean
  rating: number
}
interface Stats {
  monthly_revenue: { month: number; total_revenue: number }[]
  total_inquiries: number
  total_bookings: number
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const headers = { Authorization: `Bearer ${Cookies.get("auth_token")}` }
    Promise.all([
      axiosInstance.get("/api/v1/stats", { headers }),
      axiosInstance.get("/api/v1/bookings", { headers }),
      axiosInstance.get("/api/v1/inquiry", { headers }),
      axiosInstance.get("/api/v1/review", { headers }),
    ])
      .then(([s, b, i, r]) => {
        if (s.status === 401 || b.status === 401) throw new Error("Your session has expired. Please sign in again.")
        if (s.data?.status) setStats(s.data.data)
        if (b.data?.success) setBookings(b.data.bookings ?? [])
        if (i.data?.success) setInquiries(i.data.data ?? [])
        if (r.data?.success) setReviews(r.data.reviews ?? r.data.data ?? [])
      })
      .catch((e) => setError(e.message || "Could not load the dashboard"))
      .finally(() => setLoading(false))
  }, [])

  const today = startOfDay(new Date())
  const pending = useMemo(
    () => bookings.filter((b) => !b.isVerified && b.status !== "rejected" && b.status !== "overlap"),
    [bookings],
  )
  const upcoming = useMemo(
    () =>
      bookings
        .filter((b) => b.isVerified && isAfter(new Date(b.endDate), today))
        .sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate)),
    [bookings, today],
  )
  const inHouse = upcoming.filter((b) => new Date(b.startDate) <= today)
  const unpublishedReviews = reviews.filter((r) => !r.isPublished).length
  const yearRevenue = stats?.monthly_revenue?.reduce((s, m) => s + m.total_revenue, 0) ?? 0
  const latestInquiries = [...inquiries].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 5)

  const greeting = (() => {
    const h = new Date().getHours()
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
  })()

  if (error) {
    return (
      <AdminPage>
        <Panel>
          <EmptyState
            icon={Inbox}
            title="Couldn't load the overview"
            body={error}
            action={
              <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
                Try again
              </button>
            }
          />
        </Panel>
      </AdminPage>
    )
  }

  const chartData = {
    labels: MONTHS,
    datasets: [
      {
        data: MONTHS.map((_, i) => stats?.monthly_revenue?.find((m) => m.month === i)?.total_revenue ?? 0),
        backgroundColor: MONTHS.map((_, i) => (i === new Date().getMonth() ? "#1f5fc4" : "#c9d6ea")),
        borderRadius: 4,
        maxBarThickness: 28,
      },
    ],
  }

  return (
    <AdminPage>
      <AdminPageHeader
        title={`${greeting}`}
        description={format(new Date(), "EEEE, d MMMM yyyy")}
        actions={
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn-quiet h-10">
            <ExternalLink className="h-4 w-4" /> View website
          </a>
        }
      />

      {/* Needs attention */}
      {!loading && (pending.length > 0 || unpublishedReviews > 0) && (
        <div className="mb-6 flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-amber-900">
            <span className="font-semibold">Needs your attention: </span>
            {[
              pending.length > 0 && `${pending.length} booking ${pending.length === 1 ? "request" : "requests"} to confirm`,
              unpublishedReviews > 0 && `${unpublishedReviews} ${unpublishedReviews === 1 ? "review" : "reviews"} waiting to be published`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <Link
            href={pending.length > 0 ? "/admin/dashboard/bookings" : "/admin/dashboard/reviews"}
            className="inline-flex items-center gap-1 text-sm font-semibold text-amber-900 underline underline-offset-4"
          >
            Review now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard label="Guests in house" value={loading ? "…" : inHouse.length} hint="Confirmed stays today" icon={BedDouble} tone="accent" />
        <StatCard label="Upcoming stays" value={loading ? "…" : upcoming.length - inHouse.length} hint="Confirmed, not yet arrived" icon={CalendarCheck} />
        <StatCard label="Pending requests" value={loading ? "…" : pending.length} hint="Waiting for you" icon={Clock} tone={pending.length ? "warning" : "neutral"} />
        <StatCard label={`Revenue ${new Date().getFullYear()}`} value={loading ? "…" : formatRs(yearRevenue)} hint="Confirmed bookings" icon={Wallet} tone="success" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Arrivals */}
        <Panel className="xl:col-span-2">
          <PanelHeader
            title="Next arrivals"
            description="Confirmed stays, soonest first"
            actions={
              <Link href="/admin/dashboard/bookings" className="text-sm font-medium text-accent-700 hover:underline">
                All bookings
              </Link>
            }
          />
          {loading ? (
            <div className="space-y-3 p-5">{[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-md bg-paper-2" />)}</div>
          ) : upcoming.length === 0 ? (
            <EmptyState icon={CalendarCheck} title="No confirmed stays coming up" body="Confirmed bookings will appear here." />
          ) : (
            <ul className="divide-y divide-hairline">
              {upcoming.slice(0, 6).map((b) => {
                const nights = differenceInCalendarDays(new Date(b.endDate), new Date(b.startDate))
                const staying = new Date(b.startDate) <= today
                const days = differenceInCalendarDays(new Date(b.startDate), today)
                return (
                  <li key={b._id} className="flex items-center gap-4 px-5 py-3.5">
                    <div className="w-14 shrink-0 text-center">
                      <p className="text-xs text-ink-3">{format(new Date(b.startDate), "MMM")}</p>
                      <p className="font-serif text-2xl leading-none text-ink tabular">{format(new Date(b.startDate), "d")}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-ink">{b.userName}</p>
                      <p className="truncate text-sm text-ink-3">
                        {b.flat?.flatName ?? "Apartment"} · {nights} {nights === 1 ? "night" : "nights"} · {b.participants ?? 1}{" "}
                        {(b.participants ?? 1) === 1 ? "guest" : "guests"}
                      </p>
                    </div>
                    {staying ? (
                      <Badge tone="success">Staying now</Badge>
                    ) : (
                      <Badge tone={days <= 2 ? "accent" : "neutral"}>{days === 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`}</Badge>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </Panel>

        {/* Pending */}
        <Panel>
          <PanelHeader title="Requests to confirm" description={`${pending.length} waiting`} />
          {loading ? (
            <div className="space-y-3 p-5">{[0, 1].map((i) => <div key={i} className="h-12 animate-pulse rounded-md bg-paper-2" />)}</div>
          ) : pending.length === 0 ? (
            <EmptyState icon={Clock} title="All caught up" body="New booking requests from the website land here." />
          ) : (
            <ul className="divide-y divide-hairline">
              {pending.slice(0, 5).map((b) => (
                <li key={b._id} className="px-5 py-3.5">
                  <p className="font-medium text-ink">{b.userName}</p>
                  <p className="text-sm text-ink-3 tabular">
                    {format(new Date(b.startDate), "d MMM")} – {format(new Date(b.endDate), "d MMM")} · {b.flat?.flatName ?? "Apartment"}
                  </p>
                </li>
              ))}
              <li className="px-5 py-3">
                <Link href="/admin/dashboard/bookings" className="inline-flex items-center gap-1 text-sm font-medium text-accent-700 hover:underline">
                  Confirm or decline <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          )}
        </Panel>

        {/* Revenue */}
        <Panel className="xl:col-span-2">
          <PanelHeader title="Revenue by month" description={`${new Date().getFullYear()}, confirmed bookings · ${formatRs(yearRevenue)} total`} />
          <div className="h-64 p-5">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: { callbacks: { label: (ctx) => formatRs(Number(ctx.raw)) } },
                },
                scales: {
                  x: { grid: { display: false }, ticks: { color: "#6b6f76" } },
                  y: {
                    beginAtZero: true,
                    border: { display: false },
                    grid: { color: "rgba(0,0,0,0.06)" },
                    ticks: { color: "#6b6f76", callback: (v) => (Number(v) >= 1000 ? `${Number(v) / 1000}k` : v) },
                  },
                },
              }}
            />
          </div>
        </Panel>

        {/* Inquiries */}
        <Panel>
          <PanelHeader
            title="Latest inquiries"
            actions={
              <Link href="/admin/dashboard/inquiries" className="text-sm font-medium text-accent-700 hover:underline">
                View all
              </Link>
            }
          />
          {loading ? (
            <div className="space-y-3 p-5">{[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-md bg-paper-2" />)}</div>
          ) : latestInquiries.length === 0 ? (
            <EmptyState icon={MessageSquare} title="No messages yet" />
          ) : (
            <ul className="divide-y divide-hairline">
              {latestInquiries.map((q) => (
                <li key={q._id} className="px-5 py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate font-medium text-ink">{q.name}</p>
                    <p className="shrink-0 text-xs text-ink-3">{formatDistanceToNowStrict(new Date(q.createdAt), { addSuffix: true })}</p>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-sm text-ink-2">{q.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { href: "/admin/dashboard/apartments", label: "Edit apartments & prices", icon: BedDouble },
          { href: "/admin/dashboard/offers", label: "Create an offer", icon: Wallet },
          { href: "/admin/dashboard/reviews", label: "Moderate reviews", icon: Star },
          { href: "/admin/dashboard/blogs", label: "Write an article", icon: MessageSquare },
        ].map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-3 rounded-lg border border-hairline bg-paper px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/20 hover:bg-paper-2">
            <Icon className="h-4 w-4 text-ink-3" />
            {label}
          </Link>
        ))}
      </div>
    </AdminPage>
  )
}
