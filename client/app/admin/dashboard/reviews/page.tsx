"use client"

import { ReviewsSection } from "@/components/admin/reviews-section"
import { AdminPage, AdminPageHeader } from "@/components/admin/ui"

export default function Page() {
  return (
    <AdminPage>
      <AdminPageHeader title="Reviews" description="Publish guest reviews to show them on the website." />
      <ReviewsSection />
    </AdminPage>
  )
}
