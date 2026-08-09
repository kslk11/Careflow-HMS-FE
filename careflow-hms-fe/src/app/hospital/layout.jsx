"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import HospitalSidebar from "@/components/hospital/Sidebar";

export default function HospitalLayout({ children }) {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated || user?.role !== "hospital") {
      router.replace("/login");
    }
  }, [isAuthenticated, user, loading, router]);

  if (loading) return null;
  if (!isAuthenticated || user?.role !== "hospital") return null;

  return (
    <div className="flex h-screen bg-gray-100">
      <HospitalSidebar />
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
          <h1 className="text-lg font-semibold text-gray-800">Hospital Portal</h1>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
