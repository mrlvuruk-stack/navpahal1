"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function LogoViewPage() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/images/logo.png";
    link.download = "NavPahal-Official-Logo.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-warm-off-white dark:bg-slate-950 flex flex-col justify-between p-6 md:p-12 relative overflow-hidden transition-colors duration-300">
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-brand-blue/5 dark:bg-brand-orange/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-brand-orange/5 dark:bg-brand-blue/5 blur-[120px] pointer-events-none" />
      </div>

      {/* Top Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-brand-orange transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-md">
          Official Brand Asset
        </span>
      </header>

      {/* Center Logo Area */}
      <section className="relative z-10 flex-grow flex flex-col items-center justify-center py-12 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-8 md:p-16 shadow-2xl flex items-center justify-center aspect-square md:aspect-[16/10] relative group"
        >
          {/* Subtle background mesh */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none rounded-3xl" />
          
          <Image
            src="/images/logo.png"
            alt="NavPahal Brand Logo"
            width={600}
            height={380}
            className="w-full h-auto max-h-[250px] md:max-h-[380px] object-contain relative z-10 transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-center space-y-3"
        >
          <h1 className="font-heading font-bold text-2xl text-brand-dark dark:text-white">
            NavPahal Logo
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
            The official logomark representing our citizen-first emergency preparedness and safety awareness mission.
          </p>
        </motion.div>
      </section>

      {/* Bottom Footer Action */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-900 text-xs text-slate-400">
        <span>&copy; {new Date().getFullYear()} NavPahal Social Impact. All rights reserved.</span>
        <button
          onClick={handleDownload}
          className="inline-flex items-center space-x-2 bg-brand-blue dark:bg-brand-orange text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg active:scale-95 transition-all text-xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Brand Asset</span>
        </button>
      </footer>
    </main>
  );
}
