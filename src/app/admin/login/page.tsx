"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldAlert, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminLogin() {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // If already authenticated, go directly to dashboard
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.authenticated) {
          router.push("/admin/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setAuthError("");

    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        router.push("/admin/dashboard");
      } else {
        setAuthError(data.error || "Invalid passcode. Please try again.");
      }
    } catch (err) {
      setAuthError("Failed to authenticate. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-warm-off-white dark:bg-slate-950 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden transition-colors duration-300">
      
      {/* Background Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-blue/5 dark:bg-brand-orange/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-orange/5 dark:bg-brand-blue/5 blur-3xl pointer-events-none" />
      </div>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 shadow-2xl relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-blue" />
        
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </Link>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange flex items-center justify-center mb-4 border dark:border-slate-850">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-brand-dark dark:text-white text-center leading-tight">
            Admin Console
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 text-center mt-1">
            Enter passcode to manage applications, events, and metrics.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="passcode-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Security Passcode
            </label>
            <div className="relative">
              <input
                id="passcode-input"
                type="password"
                required
                placeholder="Enter admin passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-55/40 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:border-brand-blue"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {authError && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/80 dark:border-red-900/30 text-red-650 dark:text-red-400 rounded-xl p-3.5 text-xs font-semibold">
              {authError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-brand-blue dark:bg-brand-orange text-white font-semibold rounded-xl text-sm transition-all hover:shadow-lg disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? "Authenticating..." : "Authenticate & Enter"}
          </button>
        </form>

        <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center mt-8 leading-relaxed">
          Authorized access only. Actions performed inside this console will modify live database values.
        </p>
      </div>
    </main>
  );
}
