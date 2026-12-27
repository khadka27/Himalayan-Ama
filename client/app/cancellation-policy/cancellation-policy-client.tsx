"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import Hero from "@/components/hero"
import { CalendarX, Clock, RefreshCw, Mail, Phone, MapPin, AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react"
import Link from "next/link"

export default function CancellationPolicyClient() {
    return (
        <div className="min-h-screen bg-paper">
            <Header />

            {/* Hero */}
            <Hero
                badge="Booking Flexibility"
                title="Cancellation & Refund Policy"
                description="Transparent, simple, and flexible booking cancellation guidelines for your stay at Himalayan Aama."
            />

            {/* H1 Title & Intro */}
            <section className="py-16 bg-paper">
                <div className="container-page max-w-3xl space-y-5">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            Flexible & Transparent Booking Terms
                    </h2>
                    <p className="text-xl text-ink-2 leading-relaxed">
                        At Himalayan Aama, we aim to make booking a self-catering 1BHK apartment in Lakeside, Pokhara simple, flexible, and transparent. Our cancellation and refund policy ensures guests can plan their stay confidently while reflecting the manual booking request system on our website.
                    </p>
                </div>
            </section>

            {/* Sections */}
            <section className="pb-20 bg-paper">
                <div className="container-page max-w-3xl">

                    {/* Booking Requests (H2) */}
                    <section className="border-t border-hairline py-10 space-y-4">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Booking Requests</h2>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed font-medium">
                            All bookings are handled via booking request forms on our website. Guests select dates, submit their details, and our admin reviews and confirms availability. Since online payment is not collected upfront, cancellations are primarily about adjusting confirmed bookings.
                        </p>
                    </section>

                    {/* Cancellation Policy (H2) */}
                    <section className="border-t border-hairline py-10 space-y-8">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Cancellation Policy</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-emerald-50/70 p-6 rounded-md border border-emerald-100 space-y-3">
                                <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                                    7+
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">7+ Days Before Check-in</h3>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                    Guests may cancel by contacting us via email or phone and receive full cancellation confirmation.
                                </p>
                            </div>

                            <div className="bg-blue-50/70 p-6 rounded-md border border-hairline space-y-3">
                                <div className="h-10 w-10 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold">
                                    3-6
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">3–6 Days Before Check-in</h3>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                    Guests may cancel with 50% consideration, which will reflect any pre-approved payment arrangements.
                                </p>
                            </div>

                            <div className="bg-amber-50/70 p-6 rounded-md border border-amber-100 space-y-3">
                                <div className="h-10 w-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                                    &lt;3
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">Under 3 Days Before Check-in</h3>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                    Cancellation may not be accommodated due to limited notice, and admin approval is required.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-md border border-slate-100 flex items-start gap-4">
                            <AlertCircle className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-sm text-gray-700 font-medium leading-relaxed">
                                <strong>Note:</strong> If guests have already made any advance payment or deposit (optional, per arrangement), refunds are processed manually according to the above schedule.
                            </p>
                        </div>
                    </section>

                    {/* How to Cancel (H2) & Refund Process (H2) */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-6">
                            <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                                <h2 className="font-serif text-2xl font-medium sm:text-3xl">How to Cancel</h2>
                            </div>
                            <p className="text-gray-600 font-medium text-base">
                                To cancel a booking request or confirmed stay:
                            </p>
                            <ol className="space-y-3 text-base text-gray-700 font-medium list-decimal pl-5">
                                <li>Contact us at <a href="mailto:info@himalayanaama.com" className="text-blue-600 font-bold underline">info@himalayanaama.com</a> or via phone/WhatsApp.</li>
                                <li>Provide your booking ID, name, and check-in dates.</li>
                                <li>Our team will confirm the cancellation and update the calendar in the admin portal.</li>
                            </ol>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-6">
                            <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                                <h2 className="font-serif text-2xl font-medium sm:text-3xl">Refund Process</h2>
                            </div>
                            <div className="space-y-3 text-base text-gray-600 font-medium leading-relaxed">
                                <p>
                                    Refunds (if applicable) are processed manually by admin and typically take <strong>5–7 business days</strong>.
                                </p>
                                <p>
                                    Any bank or transaction processing time may vary depending on your payment provider.
                                </p>
                            </div>
                        </section>
                    </div>

                    {/* Changes to Booking (H2) */}
                    <section className="border-t border-hairline py-10 space-y-4">
                        <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Changes to Booking</h2>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed font-medium">
                            If you wish to modify your booking dates, contact us as soon as possible. Modifications are subject to availability, and the admin will update the booking status in the portal.
                        </p>
                    </section>

                    {/* Contact for Assistance (H2) */}
                    <section className="mt-6 rounded-md bg-paper-2 p-6 sm:p-8 space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Contact for Assistance</h2>
                            <p className="text-ink-2 text-lg font-medium">
                                For any questions or concerns regarding cancellations, refunds, or booking changes:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                            <div className="flex items-center gap-4 border border-hairline bg-paper p-4 rounded-md">
                                <Mail className="h-6 w-6 text-ink-3 shrink-0" />
                                <div>
                                    <span className="text-xs text-ink-3 block">Email</span>
                                    <a href="mailto:info@himalayanaama.com" className="font-medium text-ink hover:text-accent-700 text-sm">
                                        info@himalayanaama.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border border-hairline bg-paper p-4 rounded-md">
                                <Phone className="h-6 w-6 text-ink-3 shrink-0" />
                                <div>
                                    <span className="text-xs text-ink-3 block">Phone</span>
                                    <a href="tel:+9779816685279" className="font-medium text-ink hover:text-accent-700 text-sm">
                                        +977 9816685279
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border border-hairline bg-paper p-4 rounded-md">
                                <MapPin className="h-6 w-6 text-ink-3 shrink-0" />
                                <div>
                                    <span className="text-xs text-ink-3 block">Address</span>
                                    <span className="font-medium text-ink text-sm">Street No. 10, Lakeside, Pokhara</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-hairline text-center">
                            <p className="text-ink-2 text-sm font-medium italic">
                                At Himalayan Aama, we are committed to providing a stress-free, BBQ-friendly self-catering stay in Pokhara, giving our guests peace of mind and the flexibility they need when planning their trip.
                            </p>
                        </div>
                    </section>

                </div>
            </section>

            <Footer />
        </div>
    )
}
