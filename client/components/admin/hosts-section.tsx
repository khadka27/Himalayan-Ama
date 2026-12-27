"use client"

import { useEffect, useState } from "react"
import { Edit2, Plus, X, Trash2, Users, User, Briefcase, Info, Camera, Eye, EyeOff, Quote, Globe, Award } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import Loading from "@/components/loading"
import Cookies from "js-cookie"
import Image from "next/image"
import Swal from "sweetalert2"

interface Host {
    _id: string
    hostName: string
    imageUri: string
    profession?: string
    quote?: string
    bio?: string
    bioParagraphs?: string[]
    languages?: string[] | string
    hospitalityBadge?: string
    isActive: boolean
}

export function HostsSection() {
    const [hosts, setHosts] = useState<Host[]>([])
    const [showForm, setShowForm] = useState(false)
    const [editingHost, setEditingHost] = useState<Host | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [imageFile, setImageFile] = useState<File | null>(null)
    const TOKEN = Cookies.get("auth_token")

    const [formData, setFormData] = useState({
        hostName: "",
        profession: "",
        quote: "",
        bio: "",
        bioParagraphsText: "",
        languagesText: "",
        hospitalityBadge: "",
        isActive: true
    })

    useEffect(() => {
        fetchHosts()
    }, [])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeForm()
            }
        }
        if (showForm) {
            window.addEventListener("keydown", handleKeyDown)
        }
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [showForm])

    const fetchHosts = async () => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.get("/api/v1/host/getAllHosts")
            if (data.success) {
                setHosts(data.hosts)
            }
        } catch (err) {
            console.error(err)
            toast.error("Failed to fetch hosts")
        } finally {
            setIsLoading(false)
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setImageFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.hostName) {
            toast.info("Host name is required")
            return
        }

        try {
            setIsLoading(true)
            const payload = new FormData()
            payload.append("hostName", formData.hostName)
            payload.append("profession", formData.profession)
            payload.append("quote", formData.quote)
            payload.append("bio", formData.bio)
            payload.append("hospitalityBadge", formData.hospitalityBadge)
            payload.append("isActive", formData.isActive.toString())

            const paragraphs = formData.bioParagraphsText
                .split("\n")
                .map(p => p.trim())
                .filter(Boolean)
            payload.append("bioParagraphs", JSON.stringify(paragraphs))

            const langs = formData.languagesText
                .split(",")
                .map(l => l.trim())
                .filter(Boolean)
            payload.append("languages", JSON.stringify(langs))

            if (imageFile) {
                payload.append("hostImage", imageFile)
            }

            if (editingHost) {
                payload.append("_id", editingHost._id)
                const { data } = await axiosInstance.put("/api/v1/host/updateHost", payload, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${TOKEN}`
                    }
                })
                if (data.success) {
                    toast.success("Host updated successfully")
                    fetchHosts()
                    closeForm()
                }
            } else {
                const { data } = await axiosInstance.post("/api/v1/host/addHost", payload, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${TOKEN}`
                    }
                })
                if (data.success) {
                    toast.success("Host added successfully")
                    fetchHosts()
                    closeForm()
                }
            }
        } catch (err: any) {
            console.error(err)
            toast.error(err.response?.data?.message || "Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        const result = await Swal.fire({
            title: "Delete Host?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, delete it!"
        })

        if (result.isConfirmed) {
            try {
                setIsLoading(true)
                const { data } = await axiosInstance.delete(`/api/v1/host/deleteHost/${id}`, {
                    headers: { Authorization: `Bearer ${TOKEN}` }
                })
                if (data.success) {
                    toast.success("Host deleted")
                    fetchHosts()
                }
            } catch (err) {
                console.error(err)
                toast.error("Failed to delete host")
            } finally {
                setIsLoading(false)
            }
        }
    }

    const handleToggleActive = async (id: string, currentStatus: boolean) => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.put("/api/v1/host/updateHost",
                { _id: id, isActive: !currentStatus },
                {
                    headers: {
                        Authorization: `Bearer ${TOKEN}`
                    }
                }
            )
            if (data.success) {
                toast.success(`Host ${!currentStatus ? "activated" : "deactivated"}`)
                fetchHosts()
            }
        } catch (err) {
            console.error(err)
            toast.error("Failed to update status")
        } finally {
            setIsLoading(false)
        }
    }

    const handleEdit = (host: Host) => {
        setEditingHost(host)
        setFormData({
            hostName: host.hostName,
            profession: host.profession || "",
            quote: host.quote || "",
            bio: host.bio || "",
            bioParagraphsText: Array.isArray(host.bioParagraphs) ? host.bioParagraphs.join("\n\n") : "",
            languagesText: Array.isArray(host.languages) ? host.languages.join(", ") : (host.languages || ""),
            hospitalityBadge: host.hospitalityBadge || "",
            isActive: host.isActive
        })
        const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";
        setImagePreview(host.imageUri.startsWith("http") ? host.imageUri : `${BACKEND}/images/${host.imageUri}`)
        setShowForm(true)
    }

    const closeForm = () => {
        setShowForm(false)
        setEditingHost(null)
        setFormData({
            hostName: "",
            profession: "",
            quote: "",
            bio: "",
            bioParagraphsText: "",
            languagesText: "",
            hospitalityBadge: "",
            isActive: true
        })
        setImagePreview(null)
        setImageFile(null)
    }

    const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";

    return (
        <div className="space-y-8 pb-20">
            {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink">Hosts</h1>
                    <p className="mt-1 text-[15px] text-ink-2">Host profiles shown on the About page.</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn-primary"
                >
                    <Plus className="h-4 w-4" /> Add host
                </button>
            </div>

            {showForm && (
                <div className="fixed inset-0 w-screen h-screen min-h-screen bg-slate-900/60 flex items-center justify-center z-[100] p-4 sm:p-6 overflow-y-auto">
                    <div className="bg-paper rounded-lg sm:rounded-lg w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl my-auto">
                        <div className="px-6 sm:px-6 py-5 sm:py-6 border-b border-hairline flex justify-between items-center bg-paper-2 shrink-0">
                            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-none">
                                {editingHost ? "Edit Host Profile" : "New Host Profile"}
                            </h3>
                            <button onClick={closeForm} className="h-10 w-10 bg-paper border border-hairline flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 sm:p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="label">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                        <input
                                            type="text"
                                            value={formData.hostName}
                                            onChange={(e) => setFormData({ ...formData, hostName: e.target.value })}
                                            className="field"
                                            placeholder="e.g. Ama Yang"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="label">Profession / Role</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                        <input
                                            type="text"
                                            value={formData.profession}
                                            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                                            className="field"
                                            placeholder="e.g. MANAGER / HOST"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="label">Featured Quote / Catchphrase</label>
                                <div className="relative">
                                    <Quote className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                    <input
                                        type="text"
                                        value={formData.quote}
                                        onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                                        className="field"
                                        placeholder="e.g. Welcoming guests as part of the family..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="label">Languages Spoken</label>
                                    <div className="relative">
                                        <Globe className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                        <input
                                            type="text"
                                            value={formData.languagesText}
                                            onChange={(e) => setFormData({ ...formData, languagesText: e.target.value })}
                                            className="field"
                                            placeholder="e.g. English, Nepali"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="label">Hospitality Badge / Subtitle</label>
                                    <div className="relative">
                                        <Award className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                        <input
                                            type="text"
                                            value={formData.hospitalityBadge}
                                            onChange={(e) => setFormData({ ...formData, hospitalityBadge: e.target.value })}
                                            className="field"
                                            placeholder="e.g. Gurung Family Hospitality"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="label">Card Summary / Brief Intro</label>
                                <div className="relative">
                                    <Info className="absolute left-5 top-5 h-5 w-5 text-slate-300" />
                                    <textarea
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        className="field h-auto py-3 min-h-28"
                                        placeholder="Short summary for card view..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="label">Full Biography Paragraphs (Separate paragraphs with a new line)</label>
                                <div className="relative">
                                    <Info className="absolute left-5 top-5 h-5 w-5 text-slate-300" />
                                    <textarea
                                        value={formData.bioParagraphsText}
                                        onChange={(e) => setFormData({ ...formData, bioParagraphsText: e.target.value })}
                                        className="field h-auto py-3 min-h-28"
                                        placeholder="Paragraph 1...&#10;&#10;Paragraph 2...&#10;&#10;Paragraph 3..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="label">Profile Photo</label>
                                <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center bg-paper-2 hover:bg-slate-100/80 transition-colors cursor-pointer relative group">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                    />
                                    {imagePreview ? (
                                        <div className="relative w-36 h-36 mx-auto rounded-lg overflow-hidden border-4 border-white transition-all">
                                            <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                            <div className="absolute inset-0 bg-slate-900/60 transition-opacity flex flex-col items-center justify-center text-white gap-1 z-10">
                                                <Camera size={22} />
                                                <span className="text-xs font-semibold">Change Photo</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-14 h-11 bg-paper rounded-lg flex items-center justify-center text-slate-400 mb-1">
                                                <Camera size={24} />
                                            </div>
                                            <p className="text-sm font-semibold text-slate-700">Upload a professional portrait</p>
                                            <p className="text-xs text-slate-400 font-medium italic">Supports JPG, PNG (Recommended 800x800)</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="sticky bottom-0 bg-paper/95 pt-4 pb-4 border-t border-hairline -mx-6 sm:-mx-10 px-6 sm:px-6 -mb-6 sm:-mb-10 mt-6 space-y-4 z-20">
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
                                        className={`w-12 h-6 rounded-full transition-all relative shrink-0 cursor-pointer ${formData.isActive ? 'bg-blue-500' : 'bg-slate-300'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-paper rounded-full transition-all ${formData.isActive ? 'left-7' : 'left-1'}`} />
                                    </button>
                                    <span className="text-sm font-semibold text-slate-700">Profile is visible in "About Us" section</span>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="btn-primary flex-1"
                                    >
                                        {isLoading ? "Saving Changes..." : editingHost ? "Update Profile" : "Create Host Profile"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={closeForm}
                                        className="h-13 sm:h-11 px-6 sm:px-8 rounded-lg font-semibold bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-paper-2 border-b border-hairline">
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Host Profile</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Profession</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Quote & Details</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Status</th>
                                <th className="px-5 py-3 text-right text-xs font-medium text-ink-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                            {hosts.map((host) => (
                                <tr key={host._id} className="hover:bg-slate-50/20 transition-colors group">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-5">
                                            <div className="w-16 h-12 relative rounded-lg overflow-hidden flex-shrink-0 bg-slate-50 border border-hairline">
                                                <Image src={host.imageUri ? (host.imageUri.startsWith("http") ? host.imageUri : `${BACKEND}/images/${host.imageUri}`) : "/placeholder.svg"} alt={host.hostName} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-base font-semibold text-slate-900 leading-tight">{host.hostName}</p>
                                                <p className="text-xs font-semibold text-blue-600 mt-1">{host.hospitalityBadge || "Himalayan Aama Host"}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-semibold text-slate-600">{host.profession || "—"}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <p className="text-xs font-medium text-slate-700 line-clamp-2 max-w-[280px] italic">
                                            {host.quote ? `"${host.quote}"` : (host.bio ? `"${host.bio}"` : "No quote/bio provided.")}
                                        </p>
                                    </td>
                                    <td className="px-5 py-4">
                                        {host.isActive ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                                                <Eye size={10} /> Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-400 border border-hairline">
                                                <EyeOff size={10} /> Hidden
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <div className="flex items-center justify-end gap-3 transition-all">
                                            <button
                                                onClick={() => handleToggleActive(host._id, host.isActive)}
                                                className={`h-10 w-10 flex items-center justify-center rounded-xl border transition-all bg-paper ${host.isActive ? 'hover:bg-red-500 hover:text-white border-hairline text-slate-400' : 'hover:bg-blue-500 hover:text-white border-blue-50 text-blue-500'}`}
                                                title={host.isActive ? "Hide Host profile" : "Show Host profile"}
                                            >
                                                {host.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                            <button
                                                onClick={() => handleEdit(host)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-hairline text-slate-400 hover:bg-slate-900 hover:text-white transition-all bg-paper"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(host._id)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all bg-paper"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {hosts.length === 0 && (
                        <div className="py-24 text-center">
                            <Users size={64} className="text-slate-100 mx-auto mb-4" />
                            <p className="text-slate-400 font-semibold text-sm">No hosts registered yet</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
