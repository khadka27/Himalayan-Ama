"use client"

import { Users as UsersSection } from "@/components/admin/user-section"
import { AdminPage, AdminPageHeader } from "@/components/admin/ui"

export default function Page() {
  return (
    <AdminPage>
      <AdminPageHeader title="Admin users" description="People who can sign in to this panel." />
      <UsersSection />
    </AdminPage>
  )
}
