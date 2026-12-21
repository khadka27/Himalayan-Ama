"use client"

import type React from "react"
import Cookies from "js-cookie"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { X as XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Shared admin building blocks. Use these instead of hand-rolled      */
/* headers, cards and badges so every admin page looks the same.       */
/* ------------------------------------------------------------------ */

export function AdminPage({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
      <div>
        <h1 className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink">{title}</h1>
        {description && <p className="mt-1 text-[15px] text-ink-2">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return <section className={cn("overflow-hidden rounded-lg border border-hairline bg-paper", className)}>{children}</section>
}

export function PanelHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4">
      <div>
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-ink-3">{description}</p>}
      </div>
      {actions}
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "neutral",
}: {
  label: string
  value: React.ReactNode
  hint?: React.ReactNode
  icon?: React.ComponentType<{ className?: string }>
  tone?: "neutral" | "accent" | "warning" | "success"
}) {
  const tones = {
    neutral: "bg-paper-2 text-ink-2",
    accent: "bg-accent-50 text-accent-700",
    warning: "bg-amber-50 text-amber-700",
    success: "bg-emerald-50 text-emerald-700",
  }
  return (
    <div className="rounded-lg border border-hairline bg-paper p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-ink-2">{label}</p>
        {Icon && (
          <span className={cn("flex h-8 w-8 items-center justify-center rounded-md", tones[tone])}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-ink tabular">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-3">{hint}</p>}
    </div>
  )
}

type Tone = "neutral" | "accent" | "success" | "warning" | "danger"
const badgeTones: Record<Tone, string> = {
  neutral: "bg-paper-2 text-ink-2 ring-hairline",
  accent: "bg-accent-50 text-accent-700 ring-accent-200",
  success: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  warning: "bg-amber-50 text-amber-800 ring-amber-200",
  danger: "bg-red-50 text-red-700 ring-red-200",
}

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset", badgeTones[tone])}>
      {children}
    </span>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>
  title: string
  body?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      {Icon && (
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-paper-2 text-ink-3">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <p className="font-medium text-ink">{title}</p>
      {body && <p className="mt-1 max-w-sm text-sm text-ink-2">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/** Small square icon button for table row actions. Always visible (no hover-only actions). */
export function IconButton({
  label,
  tone = "neutral",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; tone?: "neutral" | "danger" | "success" }) {
  const tones = {
    neutral: "text-ink-2 hover:bg-paper-2 hover:text-ink",
    danger: "text-ink-2 hover:bg-red-50 hover:text-red-700",
    success: "text-ink-2 hover:bg-emerald-50 hover:text-emerald-700",
  }
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={cn("inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors disabled:opacity-40", tones[tone], className)}
      {...props}
    >
      {children}
    </button>
  )
}

/* ---------------------------- auth helpers ---------------------------- */

export interface AdminSession {
  id?: string
  role?: "admin" | "super"
}

/** Reads the role from the JWT in the auth cookie. UI-only; the API enforces permissions. */
export function readAdminSession(): AdminSession | null {
  const token = Cookies.get("auth_token")
  if (!token) return null
  try {
    const payload = token.split(".")[1]
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")))
    if (json.exp && json.exp * 1000 < Date.now()) return null
    return { id: json.id, role: json.role }
  } catch {
    return null
  }
}

export const formatRs = (n: number) => `Rs. ${Math.round(n).toLocaleString("en-IN")}`

/* ------------------------------ detail sheet ------------------------------ */


/** Right-hand slide-over for reading a full record (message, review, booking). */
export function DetailSheet({
  open,
  onOpenChange,
  title,
  subtitle,
  footer,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: React.ReactNode
  subtitle?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <SheetPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay className="fixed inset-0 z-[100] bg-ink/40 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <SheetPrimitive.Content className="fixed inset-y-0 right-0 z-[101] flex w-full max-w-lg flex-col border-l border-hairline bg-paper shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right">
          <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5">
            <div className="min-w-0">
              <SheetPrimitive.Title className="truncate font-serif text-2xl font-medium text-ink">{title}</SheetPrimitive.Title>
              {subtitle ? (
                <SheetPrimitive.Description className="mt-1 text-sm text-ink-3">{subtitle}</SheetPrimitive.Description>
              ) : (
                <SheetPrimitive.Description className="sr-only">Details</SheetPrimitive.Description>
              )}
            </div>
            <SheetPrimitive.Close className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink-2 hover:bg-paper-2" aria-label="Close">
              <XIcon className="h-4 w-4" />
            </SheetPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
          {footer && <div className="flex flex-wrap gap-2 border-t border-hairline px-6 py-4">{footer}</div>}
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    </SheetPrimitive.Root>
  )
}

/** Label/value rows for detail sheets. */
export function DetailList({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="divide-y divide-hairline rounded-lg border border-hairline">
      {items
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([k, v]) => (
          <div key={k} className="grid grid-cols-[8rem_1fr] gap-3 px-4 py-3 text-sm">
            <dt className="text-ink-3">{k}</dt>
            <dd className="min-w-0 break-words text-ink">{v}</dd>
          </div>
        ))}
    </dl>
  )
}

/** Turns "+977 98..." into a wa.me link, or null. */
export function whatsappHref(phone?: string, text?: string) {
  const digits = (phone || "").replace(/\D/g, "")
  if (digits.length < 8) return null
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`
}
