"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { authApi } from "@/utils/api";
import { useRouter } from "next/navigation";

const ROLE_REDIRECT = {
  admin: "/admin/dashboard",
  doctor: "/doctor/dashboard",
  nurse: "/nurse/dashboard",
  receptionist: "/receptionist/dashboard",
  patient: "/patient/dashboard",
};

const EmailIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const Spinner = () => (
  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);

function EyeIcon({ open }) {
  return open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
}

function InputField({ icon, isPassword, ...props }) {
  const [show, setShow] = useState(false);
  const type = isPassword ? (show ? "text" : "password") : props.type;
  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
      <input
        {...props}
        type={type}
        className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition placeholder:text-gray-400"
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(v => !v)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
          tabIndex={-1}
        >
          <EyeIcon open={show} />
        </button>
      )}
    </div>
  );
}

function Alert({ type, message }) {
  const styles = type === "error"
    ? "bg-red-50 border-red-200 text-red-700"
    : "bg-green-50 border-green-200 text-green-700";
  const icon = type === "error"
    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />;
  return (
    <div className={`mb-5 flex items-center gap-2.5 px-4 py-3 border rounded-xl text-sm ${styles}`}>
      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">{icon}</svg>
      {message}
    </div>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [flipped, setFlipped] = useState(false);

  // Redirect already-logged-in users away from login page
  useEffect(() => {
    const token = localStorage.getItem("careflow_token");
    const stored = localStorage.getItem("careflow_user");
    if (token && stored) {
      const user = JSON.parse(stored);
      router.replace(ROLE_REDIRECT[user?.role] ?? "/admin/dashboard");
    }
  }, [router]);

  // Login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Signup
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  const goToSignup = () => { setLoginError(""); setFlipped(true); };
  const goToLogin  = () => { setSignupError(""); setSignupSuccess(""); setFlipped(false); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      await login(loginEmail, loginPassword);
    } catch (err) {
      setLoginError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError(""); setSignupSuccess("");
    if (signupPassword !== signupConfirm) { setSignupError("Passwords do not match"); return; }
    setSignupLoading(true);
    try {
      await authApi.signup({ name: signupName, email: signupEmail, password: signupPassword });
      setSignupSuccess("Account created! Redirecting to sign in…");
      setSignupName(""); setSignupEmail(""); setSignupPassword(""); setSignupConfirm("");
      setTimeout(goToLogin, 1600);
    } catch (err) {
      setSignupError(err?.response?.data?.message || "Signup failed");
    } finally {
      setSignupLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Left decorative panel ── */}
      <div className="hidden lg:flex lg:w-[60%] relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-900 flex-col justify-between overflow-hidden p-12">

        {/* background grid */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        {/* blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-56 h-56 bg-indigo-300/15 rounded-full blur-2xl" />

        {/* ── Top: brand ── */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 12.5l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">CareFlow HMS</span>
          </div>
        </div>

        {/* ── Middle: hero text + stats ── */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-10">
          <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-4">Hospital Management System</p>
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-5">
            Smarter care,<br />
            <span className="text-indigo-200">better outcomes.</span>
          </h1>
          <p className="text-white/60 text-base leading-relaxed max-w-md mb-10">
            A unified platform for managing patients, doctors, appointments, billing, and analytics — all in one place, built for modern hospitals.
          </p>

          {/* stat row */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { label: "Active Patients", value: "1,284", change: "↑ 12%", color: "text-green-300" },
              { label: "Doctors on Duty", value: "48", change: "9 depts", color: "text-blue-200" },
              { label: "Today's Appts", value: "136", change: "24 pending", color: "text-yellow-200" },
            ].map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
                <p className="text-white/60 text-xs font-medium mb-1">{s.label}</p>
                <p className="text-white text-2xl font-bold">{s.value}</p>
                <p className={`text-xs mt-1 font-medium ${s.color}`}>{s.change}</p>
              </div>
            ))}
          </div>

          {/* feature list */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: "🏥", label: "Patient Records", desc: "Complete medical history" },
              { icon: "📅", label: "Appointments", desc: "Smart scheduling" },
              { icon: "💊", label: "Pharmacy", desc: "Drug & inventory mgmt" },
              { icon: "📊", label: "Analytics", desc: "Real-time reports" },
              { icon: "👥", label: "Multi-role Access", desc: "Admin, Doctor, Nurse" },
              { icon: "🔒", label: "Secure & Compliant", desc: "HIPAA-ready platform" },
            ].map(f => (
              <div key={f.label} className="flex items-start gap-3 bg-white/8 border border-white/10 rounded-xl px-4 py-3">
                <span className="text-xl leading-none mt-0.5">{f.icon}</span>
                <div>
                  <p className="text-white text-xs font-semibold">{f.label}</p>
                  <p className="text-white/50 text-xs">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom: testimonial ── */}
        <div className="relative z-10 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-indigo-400 flex items-center justify-center text-white text-sm font-bold shrink-0">S</div>
            <div>
              <p className="text-white/80 text-sm leading-relaxed italic">
                "CareFlow transformed how we manage our 300-bed hospital. Appointment wait times dropped by 40%."
              </p>
              <p className="text-indigo-200 text-xs font-semibold mt-2">Dr. Sarah Mitchell — Chief Medical Officer</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-md">

          {/* mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-2xl mb-3">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 12.5l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">CareFlow HMS</h1>
          </div>

          {/* ── Flip container ── */}
          {/* Height is fixed so the absolute back face can size correctly */}
          <div className="flip-container" style={{ height: flipped ? "auto" : undefined }}>
            <div className={`flip-card ${flipped ? "flipped" : ""}`}
              style={{ minHeight: flipped ? "560px" : "420px" }}>

              {/* ── FRONT — Login ── */}
              <div className="flip-front bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
                <p className="text-sm text-gray-500 mb-7">Sign in to your CareFlow account</p>

                {loginError && <Alert type="error" message={loginError} />}

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                    <InputField icon={<EmailIcon />} type="email" required value={loginEmail}
                      onChange={e => setLoginEmail(e.target.value)} placeholder="you@careflow.com" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-sm font-medium text-gray-700">Password</label>
                      <button type="button" className="text-xs text-indigo-600 hover:underline">Forgot password?</button>
                    </div>
                    <InputField icon={<LockIcon />} isPassword required value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)} placeholder="••••••••" />
                  </div>

                  <button type="submit" disabled={loginLoading}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl text-sm transition shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                    {loginLoading
                      ? <span className="flex items-center justify-center gap-2"><Spinner /> Signing in…</span>
                      : "Sign in"}
                  </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                  Don't have an account?{" "}
                  <button onClick={goToSignup} className="text-indigo-600 font-semibold hover:underline">
                    Sign up
                  </button>
                </p>
              </div>

              {/* ── BACK — Sign up ── */}
              <div className="flip-back bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Create account</h2>
                <p className="text-sm text-gray-500 mb-6">Join CareFlow HMS today</p>

                {signupError   && <Alert type="error"   message={signupError} />}
                {signupSuccess && <Alert type="success" message={signupSuccess} />}

                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
                    <InputField icon={<UserIcon />} type="text" required value={signupName}
                      onChange={e => setSignupName(e.target.value)} placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                    <InputField icon={<EmailIcon />} type="email" required value={signupEmail}
                      onChange={e => setSignupEmail(e.target.value)} placeholder="you@careflow.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                    <InputField icon={<LockIcon />} isPassword required value={signupPassword}
                      onChange={e => setSignupPassword(e.target.value)} placeholder="Min. 8 characters" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm password</label>
                    <InputField icon={<ShieldIcon />} isPassword required value={signupConfirm}
                      onChange={e => setSignupConfirm(e.target.value)} placeholder="Re-enter password" />
                  </div>

                  <button type="submit" disabled={signupLoading}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl text-sm transition shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mt-1">
                    {signupLoading
                      ? <span className="flex items-center justify-center gap-2"><Spinner /> Creating account…</span>
                      : "Create account"}
                  </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-5">
                  Already have an account?{" "}
                  <button onClick={goToLogin} className="text-indigo-600 font-semibold hover:underline">
                    Sign in
                  </button>
                </p>
              </div>

            </div>
          </div>
          {/* ── end flip container ── */}

        </div>
      </div>
    </div>
  );
}
