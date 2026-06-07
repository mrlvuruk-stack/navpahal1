"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back Home</span>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="w-12 h-12 bg-brand-green/10 text-brand-green flex items-center justify-center rounded-2xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tight leading-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-slate-500 text-xs md:text-sm">
            Last Updated: June 6, 2026
          </p>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-655 dark:text-slate-350 text-sm md:text-base leading-relaxed">
          <p>
            Welcome to NavPahal Foundation! These terms and conditions outline the rules and regulations for the use of NavPahal&apos;s Website, located at <a href="https://navpahal.org" className="text-brand-blue hover:underline">https://navpahal.org</a>.
          </p>
          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use NavPahal if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            1. License &amp; Use of Materials
          </h2>
          <p>
            Unless otherwise stated, NavPahal Foundation owns the intellectual property rights for all material on NavPahal. All intellectual property rights are reserved. You may access this from NavPahal for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <p>
            You must not:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Republish material from NavPahal for commercial purposes.</li>
            <li>Sell, rent or sub-license material from NavPahal.</li>
            <li>Reproduce, duplicate or copy safety guides or resources for commercial distribution.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            2. Emergency Awareness Disclaimer
          </h2>
          <p>
            NavPahal is an educational public awareness initiative. All content, guides, tutorials, and training materials published on this website are intended solely for information and preparedness purposes. They do not constitute formal medical advice, diagnosis, treatment, or professional rescue instructions. In the event of a medical or safety emergency, please contact national emergency services immediately (Ambulance: 102, Police: 112/100, Fire: 101).
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            3. User Registration and Applications
          </h2>
          <p>
            When registering for our events or applying to be a volunteer, you agree to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate, current, and complete information as prompted by the forms.</li>
            <li>Maintain the security of your information and not register on behalf of someone else without their permission.</li>
            <li>Accept that the NavPahal administration reserves the right to accept or reject any application for volunteering or event participation at our discretion.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            4. Limitation of Liability
          </h2>
          <p>
            In no event shall NavPahal Foundation, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this website or the application of emergency response skills learned from our educational resources. Your use of this website and the safety guides is at your own risk.
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            5. Governing Law
          </h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh.
          </p>
        </div>
      </section>
    </main>
  );
}
