"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Hero from "@/components/hero"
import { Reveal } from "@/components/ui/reveal"
import {
    Wifi,
    Utensils,
    Flame,
    Refrigerator,
    ChefHat,
    CheckCircle2,
    Check,
    Coffee,
    Loader2,
    Heart,
    Wrench,
    MapPin,
    Building2,
    Compass,
    Shield,
    Plus,
    ShowerHead,
    Lock,
    Trash2,
    Zap,
    Shirt,
    ShoppingBag,
    Footprints,
    FileText,
    Coins,
    Glasses,
    Layout,
    List,
    Layers,
    Activity,
    Cloud,
    Sun,
    Moon
} from "lucide-react"
import Image from "next/image"
import axiosInstance from "@/services/axios-instance"

const iconsMap: any = {
    Wifi, Utensils, Flame, Refrigerator, ChefHat,
    Heart, Wrench, MapPin, Building2, Compass, Shield, ShowerHead, Lock, Trash2, Zap,
    Layout, List, Layers, Activity, Cloud, Sun, Moon
}

const detailedServices = [
    {
        category: "COMFORT & WELLNESS",
        title: "Free Access to the Yoga Hall",
        description: "Start your morning with movement or slow down after exploring Pokhara. Guests at Himalayan Aama enjoy free access to the yoga hall, giving you a peaceful space to stretch, practice yoga, meditate, or simply relax.",
        image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop",
        icon: "Heart",
        features: [
            "Complimentary guest access",
            "Peaceful space for yoga and meditation",
            "Useful before or after trekking",
            "Easy way to maintain your wellness routine"
        ]
    },
    {
        category: "A WARM WELCOME",
        title: "Your First Meal Is On Us",
        description: "After a long journey, settling into your Lakeside Pokhara stay should feel easy. Guests receive a complimentary first-day meal, giving you time to relax before heading out to explore the city.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2074&auto=format&fit=crop",
        icon: "Utensils",
        features: [
            "First-day meal complimentary",
            "Thoughtful welcome for every stay",
            "Convenient after a long journey",
            "Settle in before exploring Pokhara"
        ]
    },
    {
        category: "SELF-CATERING LIVING",
        title: "Cook, Eat & Stay Your Way",
        description: "Enjoy the flexibility of a self-catering apartment in Pokhara with kitchen facilities that let you prepare meals on your own schedule. Bring your own groceries, prepare breakfast before sightseeing, or cook a simple meal after a long day around Lakeside.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        icon: "ChefHat",
        features: [
            "Self-catering kitchen",
            "Kitchen utensils",
            "Refrigerator",
            "Freedom to prepare your own meals"
        ]
    },
    {
        category: "OUTDOOR MOMENTS",
        title: "Enjoy a BBQ in the Compound",
        description: "Looking for a relaxed evening without heading out again? Guests can enjoy a BBQ in the compound, making it easy to prepare food and spend time together at your own pace. It is a simple way to enjoy a slower evening during your apartment stay in Pokhara.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2074&auto=format&fit=crop",
        icon: "Flame",
        features: [
            "BBQ space in the compound",
            "Ideal for relaxed evenings",
            "Prepare your own food",
            "Enjoy more time at the property"
        ]
    },
    {
        category: "EVERYDAY SUPPORT",
        title: "Plumbing Service",
        description: "A small maintenance issue should not interrupt your stay. Plumbing assistance is available for guests who experience plumbing-related concerns during their time at the apartment.",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop",
        icon: "Wrench",
        features: [
            "Plumbing assistance",
            "Support when issues arise",
            "Help with apartment-related concerns",
            "More comfortable stay experience"
        ]
    },
    {
        category: "ESSENTIAL APARTMENT SUPPORT",
        title: "Gas Service",
        description: "Guests using the kitchen can receive assistance with gas-related concerns during their stay. This support helps make self-catering easier, especially for travelers staying several days and using the apartment kitchen regularly.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        icon: "Flame",
        features: [
            "Gas service assistance",
            "Support for self-cooking guests",
            "Help with apartment-related concerns",
            "Convenient longer-stay support"
        ]
    },
    {
        category: "HERE WHEN YOU NEED US",
        title: "Assistance With Apartment Issues",
        description: "If something in the apartment needs attention, you do not have to manage it alone. Guests can contact the team for assistance with basic maintenance, utilities, or other apartment-related concerns during their stay.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        icon: "Shield",
        features: [
            "Apartment-related assistance",
            "Guest support when needed",
            "Help with basic maintenance concerns",
            "More comfortable and convenient stay"
        ]
    },
    {
        category: "EXPLORE WITH EASE",
        title: "A Convenient Base in Lakeside Pokhara",
        description: "Himalayan Aama offers a private apartment stay in Lakeside Pokhara, giving travelers a convenient base for exploring the city while enjoying the independence of apartment-style accommodation. Whether you are visiting tourist attractions, preparing for trekking, or simply spending a few relaxed days near Lakeside, the location helps you experience Pokhara at your own pace.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop",
        icon: "MapPin",
        features: [
            "Convenient Lakeside location",
            "Easy access to nearby attractions",
            "Comfortable base for exploring Pokhara",
            "Suitable for short and longer stays"
        ]
    },
    {
        category: "15-MINUTE WALK",
        title: "Discover a Nearby Monastery",
        description: "A nearby monastery is approximately a 15-minute walk from Himalayan Aama, giving guests an easy way to experience a quieter and more reflective side of the local area. It can be a peaceful addition to a morning walk or a relaxed evening around Lakeside.",
        image: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?q=80&w=2070&auto=format&fit=crop",
        icon: "Building2",
        features: [
            "Approximately 15-minute walk",
            "Easy to explore independently",
            "Peaceful nearby experience",
            "Cultural and spiritual surroundings"
        ]
    },
    {
        category: "YOUR STAY, YOUR EXPERIENCE",
        title: "Tourist Places Within Easy Reach",
        description: "Staying in Lakeside gives you the flexibility to explore many of Pokhara’s popular places without turning every day into a complicated itinerary. Use Himalayan Aama as a comfortable base, then choose whether you want sightseeing, adventure, local food, cultural experiences, or simply a slower day at the apartment.",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
        icon: "Compass",
        features: [
            "Tourist places easily accessible",
            "Convenient starting point for exploring",
            "Flexible for different travel styles",
            "Ideal base for experiencing Pokhara"
        ]
    }
]

const whatsIncludedList = [
    { title: "Fresh Linens & Towels", desc: "Fresh essentials for a clean and comfortable apartment stay." },
    { title: "Toiletries", desc: "Useful everyday toiletries to help you settle in more easily." },
    { title: "Free Wi-Fi", desc: "Stay connected throughout your visit with complimentary Wi-Fi, useful for browsing, planning your trip, keeping in touch, or working remotely during your stay in Pokhara." },
    { title: "Hot Shower", desc: "Enjoy a hot shower after a day of sightseeing, trekking, or exploring Lakeside. It is a simple comfort that can feel especially welcome after outdoor activities or a long journey." },
    { title: "Coffee, Tea & Sugar", desc: "Simple refreshments you can enjoy whenever you want." },
    { title: "Basic Spices & Oil", desc: "Helpful kitchen essentials for guests planning to prepare their own meals." },
    { title: "Gas & Electricity", desc: "Essential utilities to support a comfortable self-catering stay in Pokhara." },
    { title: "Property Maintenance", desc: "Practical assistance to help keep the apartment comfortable and functional." },
    { title: "Secure Storage", desc: "Convenient space for keeping your belongings during your stay." },
    { title: "Garbage Management", desc: "A cleaner and more convenient environment throughout your time at the property." }
]

const whatsToBringList = [
    { title: "Your Favorite Toiletries", desc: "Bring any personal products you prefer to use during your stay." },
    { title: "Specialty Groceries", desc: "Pick up your favorite ingredients if you plan to cook meals in the apartment." },
    { title: "Reusable Water Bottle", desc: "Useful while walking around Lakeside, sightseeing, or preparing for outdoor activities." },
    { title: "Lightweight Jacket", desc: "Pokhara weather can vary, so carrying an extra layer can be useful during your trip." },
    { title: "Personal Electronics", desc: "Bring your phone, camera, laptop, chargers, or other devices you may need." },
    { title: "Comfortable Footwear", desc: "Helpful for Lakeside walks, local sightseeing, and exploring nearby places." },
    { title: "Travel Insurance Documents", desc: "Keep important travel and insurance information easily accessible." },
    { title: "Local Currency", desc: "Useful for small purchases, food, local transport, and nearby experiences." }
]

export default function ServicesPage() {
    const [amenities, setAmenities] = useState<any[]>(detailedServices)
    const [isLoading, setIsLoading] = useState(false)

    const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000"

    useEffect(() => {
        fetchServices()
    }, [])

    const fetchServices = async () => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.get("/api/v1/services/active")
            if (data.success && data.services && data.services.length > 0) {
                const mapped = data.services.map((srv: any) => {
                    let parsedFeatures: string[] = []
                    if (Array.isArray(srv.features)) {
                        parsedFeatures = srv.features
                    } else if (typeof srv.features === "string") {
                        try {
                            parsedFeatures = JSON.parse(srv.features)
                        } catch {
                            parsedFeatures = srv.features.split(",").map((f: string) => f.trim()).filter(Boolean)
                        }
                    }
                    const imageSrc = srv.image 
                        ? (srv.image.startsWith("http") ? srv.image : `${BACKEND}/images/${srv.image}`)
                        : "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"

                    return {
                        _id: srv._id,
                        category: srv.category || "AMENITY & SERVICE",
                        title: srv.title,
                        description: srv.description,
                        image: imageSrc,
                        icon: srv.icon || "Heart",
                        features: parsedFeatures
                    }
                })
                setAmenities([...detailedServices, ...mapped])
            }
        } catch (err) {
            console.error("Failed to fetch dynamic services:", err)
        } finally {
            setIsLoading(false)
        }
    }

    const sentence = (t: string) => (t ? t.charAt(0) + t.slice(1).toLowerCase() : "")

    return (
        <div className="min-h-screen bg-paper">
            <Header />

            <Hero
                title="Services and amenities"
                description="Apartment-style independence with practical guest support, in Lakeside Pokhara."
                image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                imageAlt="Sitting room with sofas and a wide window"
            />

            {/* Intro */}
            <section className="py-16 md:py-24">
                <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <h2 className="h-section lg:col-span-4">More than a place to sleep</h2>
                    <div className="space-y-5 text-lg leading-relaxed text-ink-2 lg:col-span-8">
                        <p className="text-xl text-ink">
                            A stay in Pokhara should let you live at your own pace: cook your own meals, rest when you
                            need to, and get help quickly if something in the apartment needs attention.
                        </p>
                        <p>
                            A self-catering kitchen, a BBQ space, a complimentary first-day meal and free yoga hall access.
                            Independence, with support close by.
                        </p>
                    </div>
                </div>
            </section>

            {/* Amenities */}
            <section className="border-t border-hairline">
                <div className="container-page">
                    {amenities.map((item, index) => {
                        const imageSrc = item.image || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                        const flip = index % 2 === 1

                        return (
                            <Reveal
                                as="article"
                                key={item._id || index}
                                className="grid grid-cols-1 items-center gap-8 border-b border-hairline py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
                            >
                                <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                                    <p className="text-sm text-ink-3 tabular">
                                        {String(index + 1).padStart(2, "0")}
                                        <span className="mx-2 text-ink/20">/</span>
                                        {sentence(item.category || "Amenity")}
                                    </p>
                                    <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">{item.title}</h2>
                                    <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{item.description}</p>
                                    {item.features?.length > 0 && (
                                        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                            {item.features.map((feature: string, idx: number) => (
                                                <li key={idx} className="flex gap-2.5 text-[15px] text-ink">
                                                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                                    <div className="frame relative aspect-[4/3]">
                                        <Image src={imageSrc} alt={item.title} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" loading="lazy" />
                                    </div>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </section>

            {/* Included / bring */}
            <section className="bg-paper-2 py-16 md:py-24">
                <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
                    {[
                        { title: "What's included", lede: "Practical essentials, ready when you arrive.", items: whatsIncludedList },
                        { title: "What to bring", lede: "A few personal things that make the stay easier.", items: whatsToBringList },
                    ].map((col) => (
                        <div key={col.title}>
                            <h2 className="h-section">{col.title}</h2>
                            <p className="mt-3 text-lg text-ink-2">{col.lede}</p>
                            <dl className="mt-8 border-t border-hairline">
                                {col.items.map((item) => (
                                    <div key={item.title} className="border-b border-hairline py-4">
                                        <dt className="font-medium text-ink">{item.title}</dt>
                                        <dd className="mt-1 text-[15px] leading-relaxed text-ink-2">{item.desc}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    )
}
