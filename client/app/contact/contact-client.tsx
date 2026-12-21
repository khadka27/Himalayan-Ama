"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import axiosInstance from "@/services/axios-instance";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import Hero from "@/components/hero";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "general",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { flats, isLoadingFlats } = useApp();

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        phone: formData.phone || undefined,
        flat: formData.service === "general" ? "General Inquiry" : `Apartment Inquiry: ${formData.service}`,
      };

      const { data } = await axiosInstance.post("/api/v1/inquiry", payload);

      if (data.status || data.success) {
        toast.success(data.message || "Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "general",
          message: "",
        });
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (err) {
      const error = err as Error;
      toast.error(error.message || "An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whyContactPoints = [
    "Direct communication ensures the best rates and availability",
    "Get information about short-term and long-term apartment stays in Pokhara",
    "Learn about nearby attractions, Phewa Lake activities, and Lakeside Pokhara experiences",
    "Personalized assistance for couples, families, or solo travelers",
  ];

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <Hero
        title="Contact Himalayan Aama"
        description="Planning a short break or a long stay? Ask us about dates, the apartment or anything in Pokhara."
      />

      {/* Direct lines + form */}
      <section className="py-14 md:py-20">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-2xl font-medium">Fastest: WhatsApp</h2>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-2">
              For availability and bookings, a WhatsApp message gets the quickest answer.
            </p>
            <a
              href="https://wa.me/9779816685279"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 h-12 w-full px-6 text-[15px] sm:w-auto"
            >
              Message us on WhatsApp
            </a>

            <dl className="mt-12 space-y-6 border-t border-hairline pt-8">
              <div>
                <dt className="text-sm text-ink-3">Phone</dt>
                <dd className="mt-1">
                  <a href="tel:+9779816685279" className="text-lg font-medium text-ink tabular hover:text-accent-700">
                    +977 981 668 5279
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ink-3">Email</dt>
                <dd className="mt-1">
                  <a href="mailto:info@himalayanaama.com" className="text-lg font-medium text-ink break-all hover:text-accent-700">
                    info@himalayanaama.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ink-3">Address</dt>
                <dd className="mt-1 text-lg text-ink">Street No. 16, Lakeside, Pokhara, Nepal</dd>
                <dd className="mt-1 text-[15px] text-ink-2">Near Phewa Lake, easy to reach from anywhere in Pokhara.</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="h-section">Send us a message</h2>
            <p className="mt-3 text-lg text-ink-2">We reply to every message, usually within a day.</p>

            <form
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault()
                handleSubmit()
              }}
              noValidate
            >
              <div className="space-y-1.5">
                <Label htmlFor="c-name" className="label">Name</Label>
                <input id="c-name" autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="field" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-email" className="label">Email</Label>
                <input id="c-email" type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="field" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-phone" className="label">
                  Phone <span className="font-normal text-ink-3">(optional)</span>
                </Label>
                <input id="c-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+977" className="field tabular" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-type" className="label">About</Label>
                {isLoadingFlats ? (
                  <Skeleton className="h-11 w-full rounded-md" />
                ) : (
                  <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                    <SelectTrigger id="c-type" className="field !h-11 w-full justify-between">
                      <SelectValue placeholder="General question" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General question</SelectItem>
                      {flats.map((flat) => (
                        <SelectItem key={flat._id} value={flat.flatName}>
                          {flat.flatName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="c-msg" className="label">Message</Label>
                <textarea
                  id="c-msg"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your dates, how many people, and any questions"
                  className="field h-auto min-h-36 resize-y py-3"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary h-12 w-full px-6 sm:w-auto" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending
                    </>
                  ) : (
                    "Send message"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-14 md:pb-20">
        <div className="container-page">
          <div className="frame h-[320px] sm:h-[440px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d878.8156819840887!2d83.9399961!3d28.2297043!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595c96a3e7797%3A0xf5808af50c886ae1!2sHimalayan%20Aama%20Apartment!5e1!3m2!1sen!2snp!4v1770621608284!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
              title="Map: Himalayan Aama Apartment, Lakeside, Pokhara"
            />
          </div>
        </div>
      </section>

      {/* Why write to us */}
      <section className="border-t border-hairline bg-paper-2 py-14 md:py-20">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-4">Why contact us directly</h2>
          <ul className="lg:col-span-7 lg:col-start-6">
            {whyContactPoints.map((point) => (
              <li key={point} className="flex gap-4 border-b border-hairline py-4 text-lg text-ink first:border-t">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Label({ children, className, htmlFor }: { children: React.ReactNode; className?: string; htmlFor?: string }) {
  return <label htmlFor={htmlFor} className={`block ${className ?? ""}`}>{children}</label>;
}
