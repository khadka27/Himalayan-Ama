"use client"

import { useEffect, useState } from "react"
import { Edit2, Plus, X, Trash2, Home, MapPin, DollarSign, Image as ImageIcon, CheckCircle2, AlertCircle, Eye, EyeOff, BarChart3 } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import Loading from "@/components/loading"
import Cookies from "js-cookie"
import Image from "next/image"
import Swal from "sweetalert2"
import { ApartmentDetailsModal } from "./apartment-details-modal"

interface Flat {
    _id: string
    flatName: string
    location: string
    price: number
    isActive: boolean
    imagesUri: string[]
    createdAt?: string
    updatedAt?: string
}

export function ApartmentsSection() {
    const [flats, setFlats] = useState<Flat[]>([])
    const [showForm, setShowForm] = useState(false)
    const [editingFlat, setEditingFlat] = useState<Flat | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [imagePreviews, setImagePreviews] = useState<string[]>([])
    const [imageFiles, setImageFiles] = useState<File[]>([])
    const [viewingDetailsFlat, setViewingDetailsFlat] = useState<Flat | null>(null)
    const TOKEN = Cookies.get("auth_token")

    const [formData, setFormData] = useState({
        flatName: "",
        location: "",
        price: "",
        isActive: true
    })

    useEffect(() => {
        fetchFlats()
    }, [])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                resetForm()
            }
        }
        if (showForm) {
            window.addEventListener("keydown", handleKeyDown)
        }
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [showForm])

    const fetchFlats = async () => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.get("/api/v1/flats/all")
            if (data.success) {
                setFlats(data.flats)
            }
        } catch (err) {
            console.error(err)
            toast.error("Failed to fetch flats")
        } finally {
            setIsLoading(false)
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (files) {
            const newFiles = Array.from(files)
            const newPreviews: string[] = []

            newFiles.forEach((file) => {
                const reader = new FileReader()
                reader.onloadend = () => {
                    newPreviews.push(reader.result as string)
                    if (newPreviews.length === newFiles.length) {
                        setImagePreviews(prev => [...prev, ...newPreviews])
                    }
                }
                reader.readAsDataURL(file)
            })

            setImageFiles(prev => [...prev, ...newFiles])
        }
    }

    const removeImage = (index: number) => {
        setImagePreviews(prev => prev.filter((_, i) => i !== index))
        setImageFiles(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.flatName || !formData.location || !formData.price) {
            toast.info("Please fill in all required fields")
            return
        }

        try {
            setIsLoading(true)
            const formDataPayload = new FormData()
            formDataPayload.append("flatName", formData.flatName)
            formDataPayload.append("location", formData.location)
            formDataPayload.append("price", formData.price)
            formDataPayload.append("isActive", formData.isActive.toString())

            imageFiles.forEach((file) => {
                formDataPayload.append("images", file)
            })

            let response;
            if (editingFlat) {
                response = await axiosInstance.put(`/api/v1/flats/update/${editingFlat._id}`, formDataPayload, {
                    headers: {
                        'Authorization': `Bearer ${TOKEN}`,
                        'Content-Type': 'multipart/form-data'
                    },
                })
            } else {
                response = await axiosInstance.post("/api/v1/flats/create", formDataPayload, {
                    headers: {
                        'Authorization': `Bearer ${TOKEN}`,
                        'Content-Type': 'multipart/form-data'
                    },
                })
            }

            if (response.data.success) {
                toast.success(response.data.message || (editingFlat ? "Apartment updated" : "Apartment added"))
                await fetchFlats()
                resetForm()
            } else {
                toast.error(response.data.message || "Failed to save apartment")
            }
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Internal server error")
        } finally {
            setIsLoading(false)
        }
    }

    const handleDeleteFlat = async (id: string) => {
        const result = await Swal.fire({
            title: "Delete Apartment?",
            text: "This listing will be permanently removed.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete",
            confirmButtonColor: "#EF4444",
        });

        if (!result.isConfirmed) return;

        try {
            setIsLoading(true)
            const { data } = await axiosInstance.delete(`/api/v1/flats/delete/${id}`, {
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            })

            if (data.success) {
                toast.success("Apartment deleted successfully")
                await fetchFlats()
            }
        } catch (err) {
            toast.error("Failed to delete flat")
        } finally {
            setIsLoading(false)
        }
    }

    const handleToggleActive = async (flatId: string, currentStatus: boolean) => {
        try {
            setIsLoading(true)
            const { data } = await axiosInstance.put(`/api/v1/flats/status/${flatId}`, {
                status: !currentStatus
            }, {
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            })

            if (data.success) {
                setFlats(prev => prev.map(f => f._id === flatId ? { ...f, isActive: !currentStatus } : f))
                toast.success(`Apartment ${!currentStatus ? "activated" : "deactivated"}`)
            }
        } catch (err) {
            toast.error("Failed to toggle status")
        } finally {
            setIsLoading(false)
        }
    }

    const handleEditFlat = (flat: Flat) => {
        setEditingFlat(flat)
        setFormData({
            flatName: flat.flatName,
            location: flat.location,
            price: flat.price.toString(),
            isActive: flat.isActive
        })
        const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";
        const existingImages = flat.imagesUri.map(img => img.startsWith("http") ? img : `${BACKEND}/images/${img}`);
        setImagePreviews(existingImages)
        setImageFiles([])
        setShowForm(true)
    }

    const resetForm = () => {
        setFormData({
            flatName: "",
            location: "",
            price: "",
            isActive: true
        })
        setImageFiles([])
        setImagePreviews([])
        setShowForm(false)
        setEditingFlat(null)
    }

    const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";

    return (
        <div className="space-y-8 pb-20">
            {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink">Apartments</h1>
                    <p className="mt-1 text-[15px] text-ink-2">Listings, photos and nightly prices shown on the website.</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn-primary"
                >
                    <Plus className="h-4 w-4" /> Add apartment
                </button>
            </div>

            {showForm && (
                <div className="fixed inset-0 w-screen h-screen min-h-screen bg-slate-900/60 flex items-center justify-center z-[100] p-4 sm:p-6 overflow-y-auto">
                    <div className="bg-paper rounded-lg sm:rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl my-auto">
                        <div className="px-6 sm:px-6 py-5 sm:py-6 border-b border-hairline flex justify-between items-center bg-paper-2 shrink-0">
                            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-none">
                                {editingFlat ? "Refine Property" : "New Listing"}
                            </h3>
                            <button onClick={resetForm} className="h-10 w-10 bg-paper border border-hairline flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 sm:p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="label">Property Name</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={formData.flatName}
                                            onChange={(e) => setFormData({ ...formData, flatName: e.target.value })}
                                            className="field"
                                            placeholder="Emerald Heights Suite"
                                            required
                                        />
                                        
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="label">Price per night (Rs.)</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="field"
                                            placeholder="3500"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="label">Location Details</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="field"
                                        placeholder="Downtown, Kathmandu"
                                        required
                                    />
                                    <MapPin size={18} className="absolute left-5 top-4 text-slate-400" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="label">Gallery</label>
                                <div className="border-2 border-dashed border-hairline rounded-lg p-6 text-center bg-paper-2 hover:bg-slate-50 transition-colors cursor-pointer relative">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        multiple
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                    />
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-12 h-12 bg-paper rounded-lg flex items-center justify-center text-slate-400 mb-1">
                                            <ImageIcon size={24} />
                                        </div>
                                        <p className="text-sm font-semibold text-slate-700">Drop images here or click to browse</p>
                                        <p className="text-xs text-slate-400 font-semibold">Support JPG, PNG (Max 5MB)</p>
                                    </div>
                                </div>

                                {imagePreviews.length > 0 && (
                                    <div className="grid grid-cols-4 gap-4">
                                        {imagePreviews.map((preview, index) => (
                                            <div key={index} className="relative aspect-square group rounded-lg overflow-hidden border border-hairline">
                                                <Image
                                                    src={preview || "/placeholder.svg"}
                                                    alt="Preview"
                                                    fill
                                                    className="object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute top-2 right-2 h-7 w-7 bg-paper/90 text-red-500 rounded-lg flex items-center justify-center transition-all cursor-pointer"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="sticky bottom-0 bg-paper/95 pt-4 pb-4 border-t border-hairline -mx-6 sm:-mx-10 px-6 sm:px-6 -mb-6 sm:-mb-10 mt-6 space-y-4 z-20">
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
                                        className={`w-12 h-6 rounded-full transition-all relative shrink-0 cursor-pointer ${formData.isActive ? 'bg-accent-600' : 'bg-slate-300'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-paper rounded-full transition-all ${formData.isActive ? 'left-7' : 'left-1'}`} />
                                    </button>
                                    <span className="text-sm font-semibold text-slate-700">Visible for potential clients</span>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="btn-primary flex-1"
                                    >
                                        {isLoading ? "Synchronizing..." : editingFlat ? "Update Listing" : "Publish Listing"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={resetForm}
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
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Apartment</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Location</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Price</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Photos</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Status</th>
                                <th className="px-5 py-3 text-right text-xs font-medium text-ink-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                            {flats.map((flat) => (
                                <tr key={flat._id} className="hover:bg-slate-50/20 transition-colors group">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-paper-2">
                                                {flat.imagesUri?.[0] ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={flat.imagesUri[0].startsWith("http") ? flat.imagesUri[0] : `${BACKEND}/images/${flat.imagesUri[0]}`}
                                                        alt=""
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <Home size={18} className="m-auto mt-3.5 text-ink-3" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-base font-semibold text-slate-900 leading-tight">{flat.flatName}</p>
                                                <p className="mt-1 text-xs text-ink-3 tabular">ID {flat._id.slice(-6)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                                            <MapPin size={14} className="text-slate-300" />
                                            {flat.location}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-baseline gap-1 whitespace-nowrap">
                                            <span className="text-[15px] font-semibold text-ink tabular">Rs. {flat.price.toLocaleString("en-IN")}</span>
                                            <span className="text-xs text-ink-3">/ night</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex -space-x-3 overflow-hidden">
                                            {flat.imagesUri.slice(0, 3).map((img, idx) => {
                                                const src = img.startsWith("http") ? img : `${BACKEND}/images/${img}`;
                                                return (
                                                    <div key={idx} className="relative h-10 w-10 rounded-xl border-2 border-white overflow-hidden bg-slate-100">
                                                        <Image src={src} alt="Property" fill className="object-cover" />
                                                    </div>
                                                )
                                            })}
                                            {flat.imagesUri.length > 3 && (
                                                <div className="h-10 w-10 rounded-xl border-2 border-white bg-slate-900 flex items-center justify-center text-xs font-semibold text-white z-10">
                                                    +{flat.imagesUri.length - 3}
                                                </div>
                                            )}
                                            {flat.imagesUri.length === 0 && (
                                                <div className="h-10 w-10 rounded-xl border-2 border-white bg-slate-50 flex items-center justify-center text-slate-300">
                                                    <ImageIcon size={14} />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        {flat.isActive ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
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
                                                onClick={() => handleToggleActive(flat._id, flat.isActive)}
                                                className={`flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-paper transition-colors ${flat.isActive ? 'text-ink-2 hover:border-red-200 hover:bg-red-50 hover:text-red-700' : 'text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50'}`}
                                                title={flat.isActive ? "Hide Property" : "Show Property"}
                                            >
                                                {flat.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                            <button
                                                onClick={() => setViewingDetailsFlat(flat)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-hairline text-slate-400 hover:bg-slate-900 hover:text-white transition-all bg-paper"
                                                title="View Detailed Analytics"
                                            >
                                                <BarChart3 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleEditFlat(flat)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-hairline text-slate-400 hover:bg-slate-900 hover:text-white transition-all bg-paper"
                                                title="Edit Listing"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteFlat(flat._id)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all bg-paper"
                                                title="Remove Listing"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {flats.length === 0 && (
                        <div className="py-24 text-center">
                            <Home size={64} className="text-slate-100 mx-auto mb-4" />
                            <p className="text-slate-400 font-semibold text-sm">No properties listed yet</p>
                            <button onClick={() => setShowForm(true)} className="mt-4 text-accent-500 font-semibold text-sm hover:underline">Start your first listing</button>
                        </div>
                    )}
                </div>
            </div>
            <ApartmentDetailsModal
                open={!!viewingDetailsFlat}
                onOpenChange={(open) => !open && setViewingDetailsFlat(null)}
                flat={viewingDetailsFlat}
            />
        </div>
    )
}
