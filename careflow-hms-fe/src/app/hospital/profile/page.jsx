"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { hospitalApi } from "@/utils/api";
import { useAuth } from "@/context/AuthContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function HospitalProfilePage() {
  const { user } = useAuth();
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting, isDirty } } = useForm();

  useEffect(() => {
    if (!user?.id) return;
    hospitalApi.getById(user.id)
      .then(res => {
        const h = res.data.data;
        reset({ name: h.name, email: h.email, phone: h.phone ?? "", address: h.address ?? "", status: h.status });
      })
      .catch(err => toast.error(err.response?.data?.message || "Failed to load profile"));
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      await hospitalApi.update(user.id, data);
      toast.success("Profile updated successfully");
      reset(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Hospital Profile</h2>
        <p className="text-sm text-gray-500 mt-0.5">View and update your hospital information</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Hospital Name <span className="text-red-500">*</span></label>
            <input {...register("name", { required: "Name is required" })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input {...register("email", { pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} type="email"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input {...register("phone")} type="tel"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
            <textarea {...register("address")} rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
            <div className="flex gap-3">
              {["active", "inactive"].map(s => (
                <label key={s} className={`flex-1 flex items-center gap-2 px-4 py-2.5 border rounded-xl cursor-pointer text-sm font-medium capitalize transition-all ${watch("status") === s ? s === "active" ? "border-green-500 bg-green-50 text-green-700" : "border-red-400 bg-red-50 text-red-600" : "border-gray-200 bg-gray-50 text-gray-500"}`}>
                  <input type="radio" value={s} {...register("status")} className="sr-only" />
                  <span className="w-2 h-2 rounded-full bg-current opacity-60" />
                  {s}
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-gray-100">
            <button type="submit" disabled={isSubmitting || !isDirty}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white text-sm font-semibold rounded-xl transition">
              {isSubmitting && <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" /></svg>}
              {isSubmitting ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
