"use client"

import { useEffect, useState } from "react"
import { Plus, User as UserIcon, Shield, Mail, Calendar, Trash2, CheckCircle, XCircle } from "lucide-react"
import axiosInstance from "@/services/axios-instance"
import { toast } from "sonner"
import Loading from "../loading"
import Cookies from "js-cookie"
import Swal from "sweetalert2"

interface User {
  _id: string
  userName: string
  email: string
  role: string
  isActive: boolean
  approved: boolean
  createdAt: string
}

export function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ userName: "", email: "", password: "", role: "admin" })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const TOKEN = Cookies.get("auth_token")

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const { data } = await axiosInstance.get("/api/v1/user", {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })

      if (data.success) {
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to load users")
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddUser = async () => {
    if (!formData.email || !formData.userName || !formData.password) {
      toast.info("Please fill in all details");
      return;
    }
    if (formData.password.length < 10) {
      toast.info("Password must be at least 10 characters.");
      return;
    }
    try {
      setIsLoading(true);
      const { data } = await axiosInstance.post("/api/v1/user", formData, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })

      if (data.success) {
        toast.success(data.message || "User added");
        fetchUsers();
        setFormData({ userName: "", email: "", password: "", role: "admin" })
        setShowForm(false)
      } else {
        toast.error(data.message || "User not added");
      }
    } catch (err) {
      toast.error("An error occurred")
    } finally {
      setIsLoading(false);
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Remove User?",
      text: "This user will lose all access.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Remove",
      confirmButtonColor: "#EF4444",
    });

    if (!result.isConfirmed) return;

    try {
      setIsLoading(true);
      const { data } = await axiosInstance.delete(`/api/v1/user/${id}`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })

      if (data.success) {
        toast.success("User removed")
        setUsers(users.filter(u => u._id !== id))
      }
    } catch (err) {
      toast.error("Failed to delete user")
    } finally {
      setIsLoading(false);
    }
  }

  const toggleStatus = async (user: User) => {
    try {
      setIsLoading(true);
      const newStatus = !user.isActive;
      const { data } = await axiosInstance.patch(`/api/v1/user/status`, {
        _id: user._id,
        isActive: newStatus,
      }, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      })

      if (data.success) {
        toast.success("Status updated")
        setUsers(users.map((u) => u._id === user._id ? { ...u, isActive: newStatus } : u))
      }
    } catch (err) {
      toast.error("Status update failed")
    } finally {
      setIsLoading(false);
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-8">
      {isLoading && <Loading color="rgba(0, 0, 0, 0.3)" />}

      <div className="flex justify-end">
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add admin
        </button>
      </div>

      {showForm && (
        <div className="bg-paper rounded-lg border border-hairline p-6">
          <h3 className="mb-6 text-[15px] font-semibold text-ink">New admin user</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
              <label className="label">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={formData.userName}
                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                className="field"
              />
            </div>
            <div className="space-y-2">
              <label className="label">Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="field"
              />
            </div>
            <div className="space-y-2">
              <label className="label">Initial password</label>
              <input
                type="password"
                autoComplete="new-password"
                minLength={10}
                placeholder="At least 10 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="field"
              />
            </div>
            <div className="flex gap-3 h-11">
              <button
                onClick={handleAddUser}
                className="btn-primary flex-1"
              >
                Send Invite
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="w-14 h-11 flex items-center justify-center rounded-lg bg-slate-100 text-slate-400 hover:bg-slate-200 transition-all font-semibold"
              >
                <XCircle size={24} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-paper-2 border-b border-hairline">
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Team Member</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Role</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Join Date</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-ink-3">Status</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-ink-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-paper-2 transition-colors group">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-sm font-semibold text-blue-600 border border-blue-100">
                        {user.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 capitalize">{user.userName}</p>
                        <p className="text-xs font-medium text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {user.role === 'super' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent-50 text-accent-600 border border-accent-100">
                          Super Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                          Admin
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Calendar size={14} className="text-slate-300" />
                      {formatDate(user.createdAt)}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    {user.isActive ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">Active</span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-400 border border-hairline">Paused</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 transition-all">
                      <button
                        onClick={() => toggleStatus(user)}
                        className={`h-10 w-10 flex items-center justify-center rounded-xl border transition-all ${user.isActive ? 'hover:bg-amber-50 border-amber-50 text-amber-500' : 'hover:bg-emerald-50 border-emerald-50 text-emerald-500'}`}
                      >
                        {user.isActive ? <XCircle size={18} /> : <CheckCircle size={18} />}
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="h-10 w-10 flex items-center justify-center rounded-xl border border-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <div className="py-20 text-center">
              <UserIcon size={48} className="text-slate-100 mx-auto mb-4" />
              <p className="text-slate-400 font-semibold text-sm">No team members found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}