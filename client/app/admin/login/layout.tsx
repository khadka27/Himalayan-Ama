import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Admin login portal for Himalayan Aama apartment management",
}

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
