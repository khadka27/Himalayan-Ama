"use client"

import { useEffect, useState } from "react"
import { Edit2, Plus, X, Trash2, ConciergeBell, Wifi, ShowerHead, CookingPot, Flame, Leaf, Coffee, Utensils, Car, Shield, Heart, Layout, List, Layers, CheckCircle2, Activity, Cloud, Sun, Moon, Zap, Eye, EyeOff, Camera } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import Loading from "@/components/loading"
import Cookies from "js-cookie"
import Image from "next/image"
import Swal from "sweetalert2"

interface Service {
  _id: string
  title: string
  description: string
  icon: string
  image?: string
  features: string[]
  isActive: boolean
  order: number
}

export function ServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const TOKEN = Cookies.get("auth_token")

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "ConciergeBell",
    features: "",
    isActive: true,
    order: 0
  })

  const icons = ["ConciergeBell", "Wifi", "ShowerHead", "CookingPot", "Flame", "Leaf", "Coffee", "Utensils", "Car", "Shield", "Heart"]

  useEffect(() => {
    fetchServices()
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

  const fetchServices = async () => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.get("/api/v1/services/all")
      if (data.success) {
        setServices(data.services)
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to fetch services")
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
    if (!formData.title || !formData.description) {
      toast.info("Title and Description are required")
      return
    }

    try {
      setIsLoading(true)
      const formDataPayload = new FormData()
      formDataPayload.append("title", formData.title)
      formDataPayload.append("description", formData.description)
      formDataPayload.append("icon", formData.icon)
      formDataPayload.append("order", formData.order.toString())
      formDataPayload.append("isActive", formData.isActive.toString())

      const featuresArray = formData.features.split(",").map(f => f.trim()).filter(f => f !== "")
      formDataPayload.append("features", JSON.stringify(featuresArray))

      if (imageFile) {
        formDataPayload.append("image", imageFile)
      }

      let response;
      if (editingService) {
        response = await axiosInstance.put(`/api/v1/services/update/${editingService._id}`, formDataPayload, {
          headers: {
            'Authorization': `Bearer ${TOKEN}`,
            'Content-Type': 'multipart/form-data'
          }
        })
      } else {
        response = await axiosInstance.post("/api/v1/services/create", formDataPayload, {
          headers: {
            'Authorization': `Bearer ${TOKEN}`,
            'Content-Type': 'multipart/form-data'
          }
        })
      }

      if (response.data.success) {
        toast.success(editingService ? "Service updated" : "Service added")
        await fetchServices()
        resetForm()
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to save service")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete Service?",
      text: "This service will be permanently removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#EF4444",
    });

    if (!result.isConfirmed) return;

    try {
      setIsLoading(true)
      const { data } = await axiosInstance.delete(`/api/v1/services/delete/${id}`, {
        headers: { 'Authorization': `Bearer ${TOKEN}` }
      })
      if (data.success) {
        toast.success("Service deleted")
        await fetchServices()
      }
    } catch (err) {
      toast.error("Failed to delete service")
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.put(`/api/v1/services/status/${id}`, {
        status: !currentStatus
      }, {
        headers: { 'Authorization': `Bearer ${TOKEN}` }
      })

      if (data.success) {
        setServices(prev => prev.map(s => s._id === id ? { ...s, isActive: !currentStatus } : s))
        toast.success(`Service ${!currentStatus ? "activated" : "deactivated"}`)
      }
    } catch (err) {
      toast.error("Failed to update status")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon || "ConciergeBell",
      features: service.features?.join(", ") || "",
      isActive: service.isActive,
      order: service.order || 0
    })
    const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";
    setImagePreview(service.image ? (service.image.startsWith("http") ? service.image : `${BACKEND}/images/${service.image}`) : null)
    setImageFile(null)
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      icon: "ConciergeBell",
      features: "",
      isActive: true,
      order: 0
    })
    setImageFile(null)
    setImagePreview(null)
    setShowForm(false)
    setEditingService(null)
  }

  const BACKEND = process.env.NEXT_PUBLIC_BACKEND || "http://localhost:8000";

  return (
    <div className="space-y-8 pb-20">
      {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
        <div>
          <h1 className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink">Amenities</h1>
          <p className="mt-1 text-[15px] text-ink-2">Extra amenities shown on the Amenities page.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add amenity
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 w-screen h-screen min-h-screen bg-slate-900/60 flex items-center justify-center z-[100] p-4 sm:p-6 overflow-y-auto">
          <div className="bg-paper rounded-lg sm:rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl my-auto">
            <div className="px-6 sm:px-6 py-5 sm:py-6 border-b border-hairline flex justify-between items-center bg-paper-2 shrink-0">
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-none">
                {editingService ? "Edit Service" : "New Service"}
              </h3>
              <button onClick={resetForm} className="h-10 w-10 bg-paper border border-hairline flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="label">Service Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="field"
                    placeholder="Guided Meditation"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="label">Display Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                    className="field"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="label">Icon Style</label>
                <div className="flex flex-wrap gap-3">
                  {icons.map((iconName) => {
                    const iconMap: Record<string, any> = {
                      ConciergeBell, Wifi, ShowerHead, CookingPot, Flame, Leaf, Coffee, Utensils, Car, Shield, Heart
                    }
                    const IconComponent = iconMap[iconName] || ConciergeBell;
                    return (
                      <button
                        key={iconName}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon: iconName })}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all border ${formData.icon === iconName ? 'bg-accent-600 text-white border-accent-700' : 'bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100'}`}
                        title={iconName}
                      >
                        <IconComponent size={18} />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="label">Detailed Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="field h-auto py-3 min-h-28"
                  placeholder="Describe the value this service provides..."
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="label">Key Features (Comma separated)</label>
                <input
                  type="text"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  className="field"
                  placeholder="Feature 1, Feature 2, Feature 3"
                />
              </div>

              <div className="space-y-4">
                <label className="label">Cover Image</label>
                <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center bg-paper-2 hover:bg-slate-100/80 transition-colors cursor-pointer relative group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                  />
                  {imagePreview ? (
                    <div className="relative w-full h-40 rounded-lg overflow-hidden group-hover:scale-[1.01] transition-all">
                      <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                      <div className="absolute inset-0 bg-slate-900/60 transition-opacity flex flex-col items-center justify-center text-white gap-1 z-10">
                        <Camera size={24} />
                        <span className="text-xs font-semibold">Change Cover Image</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-paper rounded-lg flex items-center justify-center text-slate-400 mb-1">
                        <Layout size={24} />
                      </div>
                      <p className="text-sm font-semibold text-slate-700">Add a stunning cover image</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="sticky bottom-0 bg-paper/95 pt-4 pb-4 border-t border-hairline -mx-6 sm:-mx-10 px-6 sm:px-6 -mb-6 sm:-mb-10 mt-6 space-y-4 z-20">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
                    className={`w-12 h-6 rounded-full transition-all relative shrink-0 cursor-pointer ${formData.isActive ? 'bg-amber-500' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-paper rounded-full transition-all ${formData.isActive ? 'left-7' : 'left-1'}`} />
                  </button>
                  <span className="text-sm font-semibold text-slate-700">Visible for potential clients</span>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold h-13 sm:h-11 rounded-lg transition-all cursor-pointer"
                  >
                    {isLoading ? "Saving..." : editingService ? "Update Service" : "Publish Service"}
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
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Service</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Sequence</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Features</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Status</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-ink-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {services.sort((a, b) => a.order - b.order).map((service) => (
                <tr key={service._id} className="hover:bg-slate-50/20 transition-colors group">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-11 relative rounded-lg overflow-hidden flex-shrink-0 bg-slate-50 border border-hairline">
                        <Image src={service.image ? (service.image.startsWith("http") ? service.image : `${BACKEND}/images/${service.image}`) : "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-slate-900 leading-tight">{service.title}</p>
                        <p className="text-xs font-semibold text-slate-400 mt-1 line-clamp-1 max-w-[200px]">{service.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center font-semibold text-slate-400 text-xs">
                      {service.order}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1 max-w-[250px]">
                      {service.features?.slice(0, 3).map((f, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-xs font-semibold border border-hairline">
                          {f}
                        </span>
                      ))}
                      {service.features?.length > 3 && (
                        <span className="text-xs font-semibold text-slate-400">+{service.features.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    {service.isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <Eye size={10} /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-400 border border-hairline">
                        <EyeOff size={10} /> Disabled
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 transition-all">
                      <button
                        onClick={() => handleToggleStatus(service._id, service.isActive)}
                        className={`flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-paper transition-colors ${service.isActive ? 'text-ink-2 hover:border-red-200 hover:bg-red-50 hover:text-red-700' : 'text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50'}`}
                        title={service.isActive ? "Hide Service" : "Show Service"}
                      >
                        {service.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <button
                        onClick={() => handleEdit(service)}
                        className="h-10 w-10 flex items-center justify-center rounded-xl border border-hairline text-slate-400 hover:bg-slate-900 hover:text-white transition-all bg-paper"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(service._id)}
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
          {services.length === 0 && (
            <div className="py-24 text-center">
              <ConciergeBell size={40} className="text-ink-3 mx-auto mb-4" />
              <p className="text-slate-400 font-semibold text-sm">No services configured</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}