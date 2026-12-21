"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import Hero from "@/components/hero"
import { ShieldCheck, Lock, Database, Eye, Cookie, UserCheck, ExternalLink, RefreshCw, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react"

export default function PoliciesPageClient() {
    return (
        <div className="min-h-screen bg-paper">
            <Header />

            {/* Hero */}
            <Hero
                badge="Privacy & Security"
                title="Privacy Policy"
                description="Himalayan Aama respects your privacy and is committed to protecting your personal information."
            />

            {/* H1 Main Header Section */}
            <section className="py-16 bg-paper">
                <div className="container-page max-w-3xl space-y-5">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            Protecting Your Personal Information
                    </h2>
                    <p className="text-xl text-ink-2 leading-relaxed">
                        Himalayan Aama respects your privacy and is committed to protecting the personal information you share with us while using our website or booking our self-catering 1BHK apartment in Lakeside, Pokhara. This Privacy Policy explains how we collect, use, and safeguard your information.
                    </p>
                </div>
            </section>

            {/* Content Sections */}
            <section className="pb-20 bg-paper">
                <div className="container-page max-w-3xl">

                    {/* Information We Collect */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Information We Collect</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            When you visit our website or make a booking, we may collect the following information:
                        </p>
                        <ul className="space-y-4 text-base text-gray-700 font-medium">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-gray-900">Personal Information:</strong> Name, email address, phone number, billing address, and payment details.
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-gray-900">Booking Information:</strong> Dates of stay, number of guests, and special requests.
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-gray-900">Website Usage Data:</strong> IP address, browser type, pages visited, and interaction with our website.
                                </div>
                            </li>
                        </ul>
                        <p className="text-gray-600 text-base leading-relaxed font-medium pt-2">
                            We collect this information to provide a seamless experience when booking your private apartment in Pokhara and to improve our services.
                        </p>
                    </section>

                    {/* How We Use Your Information */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">How We Use Your Information</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            We use the information collected to:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Process bookings and confirm your stay at our apartment near Phewa Lake",
                                "Communicate with guests regarding reservations, inquiries, and special offers",
                                "Improve our website, services, and guest experience",
                                "Ensure the security and safety of guests during their stay"
                            ].map((text, idx) => (
                                <div key={idx} className="flex items-start gap-3 bg-paper-2 p-5 rounded-md border border-hairline">
                                    <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                                    <span className="text-base text-gray-800 font-bold leading-snug">{text}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Sharing Your Information */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Sharing Your Information</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            We do not sell, trade, or rent your personal information to third parties. Your data may be shared only with trusted service providers for:
                        </p>
                        <ul className="space-y-3 text-base text-gray-700 font-medium">
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Payment processing</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Email communication for booking confirmations</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                                <span>Website analytics and performance improvements</span>
                            </li>
                        </ul>
                    </section>

                    {/* Cookies & Data Security Grid */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Cookies and Tracking Technologies</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Our website may use cookies to enhance user experience, track visitor behavior, and improve functionality. You can choose to disable cookies in your browser settings, but some features of our website may not function properly without them.
                            </p>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Data Security</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Himalayan Aama uses industry-standard security measures to protect your personal information. We take reasonable steps to prevent unauthorized access, disclosure, or misuse of your data.
                            </p>
                        </section>
                    </div>

                    {/* Your Rights */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Your Rights</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            You have the right to:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Access the personal information we hold about you",
                                "Request corrections to any inaccurate information",
                                "Request deletion of your data, subject to legal obligations",
                                "Opt-out of marketing communications"
                            ].map((right, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-4 rounded-md border border-slate-100">
                                    <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                                    <span className="text-base text-gray-800 font-bold">{right}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-gray-600 text-base font-medium pt-2">
                            To exercise these rights, please contact us at{" "}
                            <a href="mailto:info@himalayanaama.com" className="text-blue-600 font-bold underline">
                                info@himalayanaama.com
                            </a>.
                        </p>
                    </section>

                    {/* External Links & Policy Changes */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">External Links</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external websites. We encourage you to read their privacy policies before providing any personal information.
                            </p>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Changes to This Privacy Policy</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Himalayan Aama may update this Privacy Policy periodically. Any changes will be posted on this page with the revised effective date. We encourage you to review this policy regularly to stay informed.
                            </p>
                        </section>
                    </div>

                    {/* Contact Us (H2) */}
                    <section className="mt-6 rounded-md bg-paper-2 p-6 sm:p-8 space-y-8">
                        <div className="space-y-3">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Contact Us</h2>
                            <p className="text-ink-2 text-lg font-medium">
                                If you have questions or concerns about this Privacy Policy or the handling of your personal information, please contact us:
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
                                    <span className="font-medium text-ink text-sm">Street No. 16, Lakeside, Pokhara</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-hairline text-center">
                            <p className="text-ink-2 text-sm font-medium italic">
                                By using our website or booking our BBQ-friendly self-catering apartment in Lakeside, Pokhara, you agree to the terms of this Privacy Policy.
                            </p>
                        </div>
                    </section>

                </div>
            </section>

            <Footer />
        </div>
    )
}
