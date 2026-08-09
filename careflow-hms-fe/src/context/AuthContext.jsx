"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/utils/axios";

const AuthContext = createContext(null);

export const ROLE_REDIRECT = {
  admin:         "/admin/dashboard",
  hospital:      "/hospital/dashboard",
  doctor:        "/doctor/dashboard",
  nurse:         "/nurse/dashboard",
  receptionist:  "/receptionist/dashboard",
  patient:       "/patient/dashboard",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("careflow_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/api/auth/login", { email, password });
    const { token, user: userData } = res.data.data;
    const loggedInUser = {
      id:    userData.userId,
      name:  userData.name,
      email: userData.email,
      role:  userData.role,
      token,
    };
    setUser(loggedInUser);
    localStorage.setItem("careflow_user",  JSON.stringify(loggedInUser));
    localStorage.setItem("careflow_token", token);
    router.push(ROLE_REDIRECT[loggedInUser.role] ?? "/login");
  };

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // ignore — proceed with local cleanup regardless
    }
    setUser(null);
    localStorage.removeItem("careflow_user");
    localStorage.removeItem("careflow_token");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
