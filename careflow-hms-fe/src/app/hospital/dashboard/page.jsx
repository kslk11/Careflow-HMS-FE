"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { hospitalApi } from "@/utils/api";
import StatusBadge from "@/components/ui/StatusBadge";

export default function HospitalDashboardPage() {
  const { user } = useAuth();
  const [departments, setDepartments] = useState([]);
  const [hospital, setHospital]       = useState(null);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    Promise.all([
      hospitalApi.getById(user.id).catch(() => null),
      hospitalApi.getAllDepartments().catch(() => ({ data: { data: [] } })),
    ]).then(([hRes, dRes]) => {
      setHospital(hRes?.data?.data ?? null);
      setDepartments(dRes?.data?.data ?? []);
    }).finally(() => setLoading(false));
  }, [user]);

  const stats = [
    { label: "Total Departments", value: departments.length, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Departments", value: departments.filter(d => d.status?.toLowerCase() === "active").length, color: "text-green-600", bg: "bg-green-50" },
    { label: "Inactive", value: departments.filter(d => d.status?.toLowerCase() === "inactive").length, color: "text-red-500", bg: "bg-red-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back, {user?.name}</p>
      </div>

      {/* Hospital info card */}
      {hospital && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center gap-5">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
            <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-lg">{hospital.name}</h3>
              <StatusBadge status={hospital.status} />
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              {hospital.email   && <span>✉ {hospital.email}</span>}
              {hospital.phone   && <span>📞 {hospital.phone}</span>}
              {hospital.address && <span>📍 {hospital.address}</span>}
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 flex items-center gap-4">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center shrink-0`}>
              <svg className={`w-5 h-5 ${s.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{loading ? "—" : s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent departments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Departments</h3>
        </div>
        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(4)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-lg animate-pulse" />)}
          </div>
        ) : departments.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">No departments yet</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {departments.slice(0, 8).map(d => (
              <div key={d.departmentId ?? d.id} className="px-6 py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{d.name}</p>
                  {d.description && <p className="text-xs text-gray-400">{d.description}</p>}
                </div>
                <StatusBadge status={d.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
