"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { toast } from "sonner"
import {
  BookOpen,
  CalendarCheck,
  ExternalLink,
  Home,
  LayoutDashboard,
  LogOut,
  Megaphone,
  MessageSquare,
  Percent,
  ConciergeBell,
  Star,
  UserCheck,
  Users,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { readAdminSession } from "@/components/admin/ui"

type Item = { name: string; href: string; icon: React.ComponentType<{ className?: string }> }

const groups: { label?: string; items: Item[]; superOnly?: boolean }[] = [
  { items: [{ name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard }] },
  {
    label: "Stays",
    items: [
      { name: "Bookings", href: "/admin/dashboard/bookings", icon: CalendarCheck },
      { name: "Apartments", href: "/admin/dashboard/apartments", icon: Home },
      { name: "Offers", href: "/admin/dashboard/offers", icon: Percent },
      { name: "Amenities", href: "/admin/dashboard/services", icon: ConciergeBell },
    ],
  },
  {
    label: "Guests",
    items: [
      { name: "Inquiries", href: "/admin/dashboard/inquiries", icon: MessageSquare },
      { name: "Reviews", href: "/admin/dashboard/reviews", icon: Star },
    ],
  },
  {
    label: "Website",
    items: [
      { name: "Journal", href: "/admin/dashboard/blogs", icon: BookOpen },
      { name: "Hosts", href: "/admin/dashboard/hosts", icon: UserCheck },
      { name: "Top banner", href: "/admin/dashboard/offer-banner", icon: Megaphone },
    ],
  },
  { label: "Team", superOnly: true, items: [{ name: "Admin users", href: "/admin/dashboard/users", icon: Users }] },
]

interface AdminSidebarProps {
  isOpen?: boolean
  closeSidebar?: () => void
}

export function AdminSidebar({ isOpen, closeSidebar }: AdminSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isSuper, setIsSuper] = useState(false)

  useEffect(() => {
    const session = readAdminSession()
    if (!session) {
      Cookies.remove("auth_token")
      router.replace("/admin/login")
      return
    }
    setIsSuper(session.role === "super")
  }, [router])

  const handleLogout = () => {
    Cookies.remove("auth_token")
    toast.success("Signed out")
    router.push("/admin/login")
  }

  const isActive = (href: string) =>
    href === "/admin/dashboard" ? pathname === href : pathname.startsWith(href)

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-hairline bg-paper-2 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
      )}
      aria-label="Admin navigation"
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <Link href="/admin/dashboard" className="flex items-baseline gap-2" onClick={closeSidebar}>
          <span className="font-serif text-xl font-medium tracking-[-0.02em] text-ink">Himalayan Aama</span>
          <span className="text-xs text-ink-3">Admin</span>
        </Link>
        <button
          type="button"
          onClick={closeSidebar}
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink-2 hover:bg-paper lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {groups
          .filter((g) => !g.superOnly || isSuper)
          .map((group, gi) => (
            <div key={gi}>
              {group.label && <p className="mb-1.5 px-3 text-xs font-medium text-ink-3">{group.label}</p>}
              <ul className="space-y-0.5">
                {group.items.map(({ name, href, icon: Icon }) => {
                  const active = isActive(href)
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={closeSidebar}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex h-9 items-center gap-3 rounded-md px-3 text-sm transition-colors",
                          active
                            ? "bg-paper font-medium text-ink shadow-sm ring-1 ring-hairline"
                            : "text-ink-2 hover:bg-paper/70 hover:text-ink",
                        )}
                      >
                        <Icon className={cn("h-4 w-4", active ? "text-accent-600" : "text-ink-3")} />
                        {name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
      </nav>

      <div className="shrink-0 space-y-0.5 border-t border-hairline p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 items-center gap-3 rounded-md px-3 text-sm text-ink-2 hover:bg-paper/70 hover:text-ink"
        >
          <ExternalLink className="h-4 w-4 text-ink-3" /> View website
        </a>
        <button
          type="button"
          onClick={handleLogout}
          className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-sm text-ink-2 hover:bg-paper/70 hover:text-ink"
        >
          <LogOut className="h-4 w-4 text-ink-3" /> Sign out
        </button>
      </div>
    </aside>
  )
}
