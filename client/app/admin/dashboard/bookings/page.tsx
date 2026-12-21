"use client"

import { Bookings as BookingsSection } from "@/components/admin/bookings-section"
import { AdminPage, AdminPageHeader } from "@/components/admin/ui"

export default function Page() {
  return (
    <AdminPage>
      <AdminPageHeader title="Bookings" description="Confirm or decline booking requests. Confirmed dates are blocked on the website calendar." />
      <BookingsSection />
    </AdminPage>
  )
}
