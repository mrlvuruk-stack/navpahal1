"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminRootRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (sessionStorage.getItem("navpahal_admin_auth") === "true") {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/admin/login");
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center font-sans">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent animate-spin rounded-full" />
        <span className="text-sm text-slate-500">Redirecting to portal...</span>
      </div>
    </main>
  );
}
