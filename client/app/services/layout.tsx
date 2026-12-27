import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Services & Amenities",
    description: "Amenities and services at Himalayan Aama apartments in Pokhara, including full kitchens, BBQ space and free Wi-Fi.",
}

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
