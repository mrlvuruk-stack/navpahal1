"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Home, BookOpen, Calendar, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-warm-off-white dark:bg-slate-950 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden transition-colors duration-300">
      
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-blue/5 dark:bg-brand-orange/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-brand-orange/5 dark:bg-brand-blue/5 blur-3xl pointer-events-none" />
      </div>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 text-center space-y-8">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange" />
        
        {/* Branding Logo */}
        <div className="flex justify-center">
          <Image
            src="/images/logo.png"
            alt="NavPahal Logo"
            width={160}
            height={64}
            className="h-16 w-auto object-contain bg-white dark:bg-slate-100 p-1 rounded-xl"
          />
        </div>

        <div className="space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded-md border border-brand-orange/10 w-fit mx-auto block">
            Error Code 404
          </span>
          <h1 className="font-heading font-extrabold text-3xl text-brand-dark dark:text-white leading-tight">
            Page Not Found.
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-450 leading-relaxed max-w-xs mx-auto">
            The page you are looking for does not exist or has been relocated to another safety coordinate.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="space-y-2.5 text-left text-xs font-semibold">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Helpful Directories</span>
          
          <Link
            href="/"
            className="flex items-center space-x-3 p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border dark:border-slate-800/80 rounded-2xl text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Home className="w-4 h-4 text-brand-blue" />
            <span>Go to Home Page</span>
          </Link>

          <Link
            href="/programs"
            className="flex items-center space-x-3 p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border dark:border-slate-800/80 rounded-2xl text-slate-700 dark:text-slate-200 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-brand-orange" />
            <span>Explore Safety Programs</span>
          </Link>

          <Link
            href="/events"
            className="flex items-center space-x-3 p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border dark:border-slate-800/80 rounded-2xl text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Calendar className="w-4 h-4 text-brand-green" />
            <span>Join Upcoming Campaigns</span>
          </Link>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-805">
          <Link
            href="/contact"
            className="inline-flex items-center space-x-1.5 text-xs text-brand-blue dark:text-brand-orange hover:underline font-semibold"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Contact Helpdesk Support</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
