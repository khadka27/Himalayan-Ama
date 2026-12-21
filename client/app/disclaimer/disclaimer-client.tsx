"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import Hero from "@/components/hero"
import { AlertCircle, Home, CreditCard, Info, UserCheck, ShieldAlert, Mail, Phone, MapPin } from "lucide-react"

export default function DisclaimerPageClient() {
    return (
        <div className="min-h-screen bg-paper">
            <Header />

            {/* Hero */}
            <Hero
                badge="Legal Information"
                title="Disclaimer & Guest Information"
                description="Important information regarding the use of our self-catering 1BHK apartment in Lakeside, Pokhara."
            />

            {/* H1 Main Title & Welcome */}
            <section className="py-16 bg-paper">
                <div className="container-page max-w-3xl space-y-5">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            Important Guest & Property Details
                    </h2>
                    <p className="text-xl text-ink-2 leading-relaxed">
                        Welcome to Himalayan Aama, a peaceful self-catering 1BHK apartment in Lakeside, Pokhara. By using our website and staying at our property, you agree to the following terms and understand the scope of our responsibilities.
                    </p>
                </div>
            </section>

            {/* Sections */}
            <section className="pb-20 bg-paper">
                <div className="container-page max-w-3xl">

                    {/* Use of the Apartment */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Use of the Apartment</h2>
                        </div>
                        <ul className="space-y-4 text-gray-600 text-lg leading-relaxed font-medium">
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-3 shrink-0" />
                                <span>Guests stay in a private 1BHK apartment with a self-catering kitchen, living area, bedroom, bathroom, and BBQ-friendly outdoor space.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-3 shrink-0" />
                                <span>BBQ and outdoor activities are allowed in the compound. Guests must follow safety precautions and supervise children at all times.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-3 shrink-0" />
                                <span>Himalayan Aama is not responsible for accidents, injuries, or damages that occur during use of the apartment or amenities.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Booking & Payments */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Booking & Payments</h2>
                        </div>
                        <ul className="space-y-3 text-base text-gray-700 font-medium">
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                                <span>Bookings are request-based; availability is confirmed manually by the admin.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                                <span>No instant payment is collected through the website in version 1.0.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                                <span>Himalayan Aama is not liable for any indirect losses, delays, or changes in travel plans related to booking requests.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Accuracy of Information & Personal Responsibility */}
                    <div>
                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Accuracy of Information</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                We strive to provide accurate information about the apartment, photos, amenities, and location near Phewa Lake, Lakeside, Pokhara.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                The admin may update availability, offers, or policies, and website content may change without prior notice.
                            </p>
                        </section>

                        <section className="border-t border-hairline py-10 space-y-4">
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Personal Responsibility</h2>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Guests are responsible for their own safety, belongings, and cooking activities during their stay.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-medium text-base">
                                Any damages to the apartment or facilities caused by guests must be reported immediately. Charges may apply for repairs.
                            </p>
                        </section>
                    </div>

                    {/* Limitation of Liability */}
                    <section className="border-t border-hairline py-10 space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Limitation of Liability</h2>
                        </div>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            Himalayan Aama, its staff, and affiliates do not accept liability for loss, injury, or inconvenience arising from staying at the property, including but not limited to accidents, natural events, or miscommunication.
                        </p>
                        <div className="bg-blue-50 p-5 rounded-md border border-hairline flex items-center gap-3">
                            <AlertCircle className="h-5 w-5 text-blue-600 shrink-0" />
                            <span className="text-sm font-bold text-gray-800">Guests are encouraged to purchase travel insurance for additional protection.</span>
                        </div>
                    </section>

                    {/* Contact */}
                    <section className="mt-6 rounded-md bg-paper-2 p-6 sm:p-8 space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Contact</h2>
                            <p className="text-ink-2 text-lg font-medium">
                                For any questions regarding this disclaimer or your stay:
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
                                    <span className="text-xs text-ink-3 block">Phone / WhatsApp</span>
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
                                Staying at Himalayan Aama means choosing a comfortable, private, and BBQ-friendly self-catering apartment near Phewa Lake. Please enjoy your stay responsibly and safely.
                            </p>
                        </div>
                    </section>

                </div>
            </section>

            <Footer />
        </div>
    )
}
