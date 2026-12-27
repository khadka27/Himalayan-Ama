"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import Hero from "@/components/hero"
import { FileText, Shield, CheckCircle2, UserCheck, AlertTriangle, Copyright, Lock, Scale, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export default function TermsPageClient() {
    return (
        <div className="min-h-screen bg-paper">
            <Header />

            {/* Hero */}
            <Hero
                title="Terms of Use"
                description="Please read these terms and conditions carefully before booking your stay with Himalayan Aama."
            />

            {/* Main Title Section (H1) */}
            <section className="py-16 bg-paper">
                <div className="container-page max-w-3xl space-y-5">
                    <h2 className="font-serif text-3xl font-medium sm:text-4xl">
            Before you book
                    </h2>
                    <p className="text-xl text-ink-2 leading-relaxed">
                        Welcome to Himalayan Aama, a private self-catering 1BHK apartment in Lakeside Pokhara, designed for travelers seeking a peaceful, comfortable, and home-like stay near Phewa Lake. By using our website and submitting a booking request, you agree to the following terms and conditions.
                    </p>
                </div>
            </section>

            {/* Terms List Sections */}
            <section className="pb-20 bg-paper">
                <div className="container-page max-w-3xl">

                    {/* 1. Scope of Services */}
                    <section className="border-t border-hairline py-10 space-y-4">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">1. Scope of Services</h2>
                        </div>
                        <div className="space-y-4 text-gray-600 text-lg leading-relaxed font-medium">
                            <p>
                                Himalayan Aama provides a fully furnished apartment stay in Pokhara with kitchen facilities, BBQ space, and a private living environment suitable for couples, small families, and long stays.
                            </p>
                            <p>
                                Booking requests can be made through our website. All bookings are subject to availability and admin confirmation.
                            </p>
                        </div>
                    </section>

                    {/* 2. Booking, Payment, and Cancellation */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">2. Booking, Payment, and Cancellation</h2>
                        </div>
                        <ul className="space-y-3 text-gray-700 text-base font-medium">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <span>All bookings are subject to availability.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <span>Guests must provide accurate details during the booking request process.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <span>Booking confirmation will be provided after review by the admin.</span>
                            </li>
                        </ul>

                        <div className="space-y-4 bg-slate-50 p-6 rounded-md border border-slate-100">
                            <h3 className="text-xl font-bold text-gray-900">Payment & Refund Policy</h3>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Booking payments, if taken as an advance or deposit, are non-refundable once the booking is confirmed. In case of cancellation, guests may request to transfer their booking to another date, subject to availability and approval.
                            </p>
                        </div>

                        <div className="space-y-4 bg-paper-2 p-6 rounded-md border border-hairline">
                            <h3 className="text-xl font-bold text-gray-900">Transfer to Another Guest</h3>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                If a guest is unable to stay, they may transfer their booking to a friend, family member, or known person. The guest must inform Himalayan Aama in advance with the updated guest details. The new guest must follow all booking terms, house rules, and identification requirements. This option allows flexibility while maintaining the non-refundable booking policy.
                            </p>
                        </div>

                        <p className="text-gray-600 italic text-base font-medium">
                            Himalayan Aama reserves the right to refuse or cancel bookings that violate policies or local regulations.
                        </p>
                    </section>

                    {/* 3. Guest Responsibilities */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">3. Guest Responsibilities</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            Guests staying at our self-catering apartment in Lakeside Pokhara are expected to:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Respect the apartment property, furniture, and amenities.",
                                "Maintain a peaceful and respectful environment.",
                                "Use kitchen and BBQ facilities responsibly.",
                                "Follow all house rules and local regulations.",
                                "Avoid illegal activities or disturbances."
                            ].map((rule, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                                    <span className="text-base text-gray-800 font-bold">{rule}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-red-500 font-bold text-sm bg-red-50 p-4 rounded-xl border border-red-100">
                            Failure to comply may result in termination of stay without refund.
                        </p>

                        <div className="pt-2">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Damages and Loss of Property</h3>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Guests are responsible for any damage or loss of property during their stay. The current value of damaged or lost items will be charged accordingly.
                            </p>
                        </div>
                    </section>

                    {/* 4. Limitation of Liability */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">4. Limitation of Liability</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            Himalayan Aama is not responsible for:
                        </p>
                        <ul className="space-y-3 text-base text-gray-700 font-medium">
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Personal injuries, accidents, or health-related incidents.</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Loss, theft, or damage of personal belongings.</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Travel disruptions, delays, or unforeseen circumstances.</span>
                            </li>
                        </ul>
                        <p className="text-gray-600 text-base font-medium leading-relaxed pt-2">
                            Guests accept full responsibility for their actions while staying in our private apartment near Phewa Lake.
                        </p>
                    </section>

                    {/* 5. Intellectual Property & 6. Privacy and Data */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">5. Intellectual Property</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                All website content including images, text, and branding is the property of Himalayan Aama and is protected by copyright laws. Unauthorized use or reproduction is strictly prohibited.
                            </p>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">6. Privacy and Data</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                We respect your privacy. Personal information such as name, phone number, and email is collected only for booking, communication, and guest services. Please refer to our{" "}
                                <Link href="/policies" className="text-blue-600 font-bold underline">
                                    Privacy Policy
                                </Link>{" "}
                                for more details.
                            </p>
                        </section>
                    </div>

                    {/* 7. Changes to Terms & 8. Governing Law */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">7. Changes to Terms</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Himalayan Aama reserves the right to update or modify these terms at any time. Continued use of the website indicates acceptance of the updated terms.
                            </p>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">8. Governing Law</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                These Terms of Use are governed by the laws of Nepal. Any disputes will be handled under the jurisdiction of Nepal.
                            </p>
                        </section>
                    </div>

                    {/* 9. Contact Us */}
                    <section className="mt-6 rounded-md bg-paper-2 p-6 sm:p-8 space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">9. Contact Us</h2>
                            <p className="text-ink-2 text-lg font-medium">
                                If you have any questions regarding these Terms of Use, please contact us:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            <div className="flex items-center gap-4 border border-hairline bg-paper p-4 rounded-md">
                                <Mail className="h-6 w-6 text-ink-3 shrink-0" />
                                <div>
                                    <span className="text-xs text-ink-3 block">Email</span>
                                    <a href="mailto:info@himalayanaama.com" className="font-medium text-ink hover:text-accent-700 text-base">
                                        info@himalayanaama.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border border-hairline bg-paper p-4 rounded-md">
                                <MapPin className="h-6 w-6 text-ink-3 shrink-0" />
                                <div>
                                    <span className="text-xs text-ink-3 block">Location</span>
                                    <span className="font-medium text-ink text-base">Street No. 10, Lakeside, Pokhara, Nepal</span>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>
            </section>

            <Footer />
        </div>
    )
}
