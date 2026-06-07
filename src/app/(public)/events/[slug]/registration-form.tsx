"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCheck } from "lucide-react";

interface FormProps {
  eventId: string;
  eventTitle: string;
}

export default function EventRegistrationForm({ eventId, eventTitle }: FormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/events/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          eventTitle,
          ...formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Redirect to success page
        router.push(
          `/success?type=event&eventTitle=${encodeURIComponent(eventTitle)}&name=${encodeURIComponent(formData.fullName)}`
        );
      } else {
        setErrorMessage(data.error || "Failed to submit registration. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Unable to connect to the server. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-650 rounded-xl p-3.5 text-xs font-semibold">
          {errorMessage}
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
          Full Name
        </label>
        <input
          type="text"
          required
          name="fullName"
          placeholder="e.g. Sameer Verma"
          value={formData.fullName}
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
          Email Address
        </label>
        <input
          type="email"
          required
          name="email"
          placeholder="name@example.com"
          value={formData.email}
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
          Mobile Number
        </label>
        <input
          type="tel"
          required
          name="phone"
          placeholder="+91 XXXXX XXXXX"
          value={formData.phone}
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
          Institution / Company
        </label>
        <input
          type="text"
          name="organization"
          placeholder="e.g. Greenwood College (Optional)"
          value={formData.organization}
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
      >
        <UserCheck className="w-4 h-4" />
        <span>{isSubmitting ? "Processing..." : "Confirm Seat Reservation"}</span>
      </button>
    </form>
  );
}
