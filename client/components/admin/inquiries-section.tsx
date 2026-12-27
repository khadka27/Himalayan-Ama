"use client"

import { useEffect, useState } from "react"
import { ChevronRight, MessageSquare, Phone, Mail } from "lucide-react"
import { format } from "date-fns"
import { DetailList, DetailSheet, whatsappHref } from "@/components/admin/ui"
import { toast } from "sonner"
import axiosInstance from "@/services/axios-instance"
import Cookies from "js-cookie"
import Loading from "../loading"

interface Inquiry {
    _id: string
    name: string
    email: string
    phone?: string
    flat: string
    message: string
    createdAt: string
}

export function InquiriesSection() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [selected, setSelected] = useState<Inquiry | null>(null)
    const TOKEN = Cookies.get("auth_token")

    useEffect(() => {
        fetchInquiries()
    }, [])

    const fetchInquiries = async () => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.get("/api/v1/inquiry", {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            })

            if (data.success) {
                setInquiries(data.data)
            }
        } catch (err) {
            const Err = err as Error
            toast.error(Err.message)
        } finally {
            setIsLoading(false)
        }
    }

    const getInitials = (name?: string | null) => {
        return name
            ?.split(" ")
            .filter(word => word.length > 0)
            .map((word) => word[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "??"
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        })
    }



    return (
        <div className="space-y-6">
            {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}
            {/* Inquiries Table Card */}
            <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
                <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
                    <h2 className="text-[15px] font-semibold text-ink">All messages</h2>
                    <span className="text-sm text-ink-3 tabular">{inquiries.length} total</span>
                </div>
                {inquiries.length === 0 ? (
                    <div className="text-center py-24 px-6">
                        <div className="w-20 h-20 bg-slate-50 rounded-lg flex items-center justify-center mx-auto mb-6 text-slate-200">
                            <MessageSquare size={40} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">No inquiries yet</h3>
                        <p className="text-slate-500 font-medium max-w-xs mx-auto">Once customers send messages from the contact page, they will appear here.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px]">
                            <thead>
                                <tr className="bg-paper-2">
                                    <th className="border-b border-hairline px-5 py-3 text-left text-xs font-medium text-ink-3">From</th>
                                    <th className="border-b border-hairline px-5 py-3 text-left text-xs font-medium text-ink-3">About</th>
                                    <th className="w-[40%] border-b border-hairline px-5 py-3 text-left text-xs font-medium text-ink-3">Message</th>
                                    <th className="border-b border-hairline px-5 py-3 text-left text-xs font-medium text-ink-3">Received</th>
                                    <th className="border-b border-hairline px-5 py-3 text-right text-xs font-medium text-ink-3"><span className="sr-only">Open</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline">
                                {inquiries.map((inquiry) => (
                                    <tr
                                        key={inquiry._id}
                                        onClick={() => setSelected(inquiry)}
                                        className="cursor-pointer transition-colors hover:bg-paper-2"
                                    >
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <p className="text-sm font-medium text-ink">{inquiry.name}</p>
                                            <p className="text-xs text-ink-3">{inquiry.email}</p>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-ink-2">{inquiry.flat.replace("Apartment Inquiry: ", "")}</td>
                                        <td className="px-5 py-4">
                                            <p className="line-clamp-2 max-w-md text-sm leading-relaxed text-ink-2">{inquiry.message}</p>
                                        </td>
                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-ink-2 tabular">
                                            {format(new Date(inquiry.createdAt), "d MMM yyyy")}
                                            <span className="block text-xs text-ink-3">{format(new Date(inquiry.createdAt), "h:mm a")}</span>
                                        </td>
                                        <td className="whitespace-nowrap px-5 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setSelected(inquiry)
                                                }}
                                                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hairline px-3 text-sm font-medium text-ink hover:bg-paper-2"
                                            >
                                                Open <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <DetailSheet
                open={!!selected}
                onOpenChange={(o) => !o && setSelected(null)}
                title={selected?.name ?? ""}
                subtitle={selected ? `Received ${format(new Date(selected.createdAt), "d MMM yyyy, h:mm a")}` : undefined}
                footer={
                    selected && (
                        <>
                            <a
                                href={`mailto:${selected.email}?subject=${encodeURIComponent("Re: your message to Himalayan Aama")}&body=${encodeURIComponent(`Hi ${selected.name.split(" ")[0]},\n\n\n\n> ${selected.message.replace(/\n/g, "\n> ")}`)}`}
                                className="btn-primary"
                            >
                                <Mail className="h-4 w-4" /> Reply by email
                            </a>
                            {whatsappHref(selected.phone) && (
                                <a href={whatsappHref(selected.phone, `Hi ${selected.name.split(" ")[0]}, thanks for your message to Himalayan Aama.`)!} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                                    <MessageSquare className="h-4 w-4" /> WhatsApp
                                </a>
                            )}
                            {selected.phone && (
                                <a href={`tel:${selected.phone.replace(/\s/g, "")}`} className="btn-quiet">
                                    <Phone className="h-4 w-4" /> Call
                                </a>
                            )}
                        </>
                    )
                }
            >
                {selected && (
                    <div className="space-y-6">
                        <div>
                            <p className="mb-2 text-sm font-medium text-ink-2">Message</p>
                            <p className="whitespace-pre-wrap rounded-lg bg-paper-2 p-4 text-[15px] leading-relaxed text-ink">{selected.message}</p>
                        </div>
                        <DetailList
                            items={[
                                ["About", selected.flat.replace("Apartment Inquiry: ", "")],
                                ["Email", <a key="e" href={`mailto:${selected.email}`} className="text-accent-700 hover:underline">{selected.email}</a>],
                                ["Phone", selected.phone || "Not given"],
                            ]}
                        />
                    </div>
                )}
            </DetailSheet>
        </div>
    )
}
