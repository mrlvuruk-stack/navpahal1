"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const type = searchParams.get("type");
  const name = searchParams.get("name") || "Citizen";
  const eventTitle = searchParams.get("eventTitle");
  const orgName = searchParams.get("orgName");

  let title = "Submission Received";
  let message = "Thank you for reaching out to NavPahal. Your request has been successfully recorded.";
  let detailBox = null;

  if (type === "volunteer") {
    title = "Application Submitted Successfully";
    message = "Thank you for volunteering with NavPahal. Our program coordinators will review your availability and active safety campaigns in your city.";
    detailBox = (
      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl text-left border dark:border-slate-800 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Applicant Name</span>
        <strong className="block text-sm text-slate-800 dark:text-slate-200">{name}</strong>
        <span className="text-xs text-slate-500 dark:text-slate-400 block pt-1 border-t dark:border-slate-800/80 mt-2">
          Orientation dispatch coordinates will be sent to your email.
        </span>
      </div>
    );
  } else if (type === "event") {
    title = "Registration Confirmed";
    message = "You have successfully registered for the upcoming safety campaign. A seat has been reserved under your name.";
    detailBox = (
      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl text-left border dark:border-slate-800 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Campaign Title</span>
        <strong className="block text-sm text-brand-blue dark:text-brand-orange leading-tight">{eventTitle}</strong>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block pt-2">Attendee Name</span>
        <strong className="block text-sm text-slate-800 dark:text-slate-200">{name}</strong>
      </div>
    );
  } else if (type === "partnership") {
    title = "Request Received";
    message = "Our institutional partnership cell has received your booking inquiry. Our team will contact you shortly.";
    detailBox = (
      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl text-left border dark:border-slate-800 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Partner Organization</span>
        <strong className="block text-sm text-slate-800 dark:text-slate-200">{orgName}</strong>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block pt-2">Contact Representative</span>
        <strong className="block text-sm text-slate-800 dark:text-slate-200">{name}</strong>
      </div>
    );
  } else if (type === "contact") {
    title = "Message Sent Successfully";
    message = "We'll get back to you soon. Thank you for connecting with the NavPahal public safety desk.";
  }

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden text-center space-y-6">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-green" />
      
      {/* Animated Success Checkmark */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/20 text-brand-green flex items-center justify-center mx-auto"
      >
        <CheckCircle2 className="w-10 h-10" />
      </motion.div>

      <div className="space-y-2">
        <h1 className="font-heading font-bold text-2xl text-brand-dark dark:text-white leading-tight">
          {title}
        </h1>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {message}
        </p>
      </div>

      {detailBox}

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col space-y-3">
        <Link
          href="/"
          className="w-full py-3 bg-brand-blue dark:bg-brand-orange hover:bg-brand-blue/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm flex items-center justify-center space-x-1.5 active:scale-95 cursor-pointer"
        >
          <span>Return to Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-warm-off-white dark:bg-slate-950 flex items-center justify-center p-6 font-sans relative overflow-hidden transition-colors duration-300">
      {/* Background Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-green/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />
      </div>

      <Suspense fallback={
        <div className="p-8 text-center text-slate-400">
          <div className="w-8 h-8 rounded-full border-2 border-brand-green border-t-transparent animate-spin mx-auto mb-4" />
          <span>Confirming transaction...</span>
        </div>
      }>
        <SuccessPageContent />
      </Suspense>
    </main>
  );
}
