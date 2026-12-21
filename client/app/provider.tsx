"use client"

import type React from "react"
import { Toaster } from "sonner"

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Toaster richColors />
            {children}
        </>
    )
}
