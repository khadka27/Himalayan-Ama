"use client"

import { InquiriesSection } from "@/components/admin/inquiries-section"
import { AdminPage, AdminPageHeader } from "@/components/admin/ui"

export default function Page() {
  return (
    <AdminPage>
      <AdminPageHeader title="Inquiries" description="Messages from the contact forms on the website." />
      <InquiriesSection />
    </AdminPage>
  )
}
