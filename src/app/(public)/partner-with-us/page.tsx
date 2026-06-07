"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Building, ShieldCheck, GraduationCap, Users, Shield, ArrowRight, HeartHandshake, CheckCircle 
} from "lucide-react";
import { motion } from "framer-motion";

const partnerTypes = [
  { type: "School", label: "School Seminars", desc: "Interactive student assemblies, helpline codes, bus evacuation drills.", icon: Building },
  { type: "College", label: "College Outreach", desc: "Defensive driving workshops, NCC/NSS forums, volunteer campaigns.", icon: GraduationCap },
  { type: "Police Department", label: "Police Collaboration", desc: "Joint traffic safety drives, public outreach campaigns, responder grids.", icon: Shield },
  { type: "NGO", label: "NGO Partnerships", desc: "Collaborative community outreach, localized volunteer deployment.", icon: HeartHandshake },
  { type: "CSR Organization", label: "Corporate CSR", desc: "Employee CPR clinics, society safety sponsorships, community funding.", icon: Users },
];

export default function PartnerWithUs() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    organizationName: "",
    organizationType: "School",
    contactPerson: "",
    email: "",
    phone: "",
    city: "",
    expectedAudience: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          organization: formData.organizationName,
          inquiryType: formData.organizationType,
          message: `Organization Type: ${formData.organizationType}\nCity: ${formData.city}\nExpected Audience: ${formData.expectedAudience}\nMessage: ${formData.message}`
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.push(
          `/success?type=partnership&orgName=${encodeURIComponent(formData.organizationName)}&name=${encodeURIComponent(formData.contactPerson)}`
        );
      } else {
        setErrorMessage(data.error || "Failed to submit request. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Unable to connect to the server. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Institutions & Corporates
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Partner with NavPahal.
          </h1>
          <p className="text-slate-650 dark:text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Book structured emergency safety drills, CPR seminars, or highway safety drives for your school, college, workforce, or residential community.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Partner types list */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-250">Target Collaborations</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm">
              We design specialized safety courses and schedules depending on your institution's specific demographics:
            </p>
          </div>

          <div className="space-y-4">
            {partnerTypes.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-5 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange flex items-center justify-center shrink-0 border dark:border-slate-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-sm text-brand-dark dark:text-slate-100">{item.label}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Partnership request form */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800/85 rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-white mb-6">
            Submit Partnership Request
          </h3>

          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-650 rounded-xl p-3.5 text-xs font-semibold mb-5">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="partner-org-name" className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
                Organization / Institution Name
              </label>
              <input
                id="partner-org-name"
                type="text"
                required
                name="organizationName"
                placeholder="e.g. Greenwood Public School"
                value={formData.organizationName}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="partner-org-type" className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Organization Type
                </label>
                <select
                  id="partner-org-type"
                  name="organizationType"
                  value={formData.organizationType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                >
                  <option value="School">School</option>
                  <option value="College">College</option>
                  <option value="Police Department">Police Department</option>
                  <option value="NGO">NGO</option>
                  <option value="CSR Organization">CSR Organization</option>
                </select>
              </div>
              <div>
                <label htmlFor="partner-city" className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider mb-1">
                  City / Location
                </label>
                <input
                  id="partner-city"
                  type="text"
                  required
                  name="city"
                  placeholder="e.g. Noida"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="partner-contact" className="block text-xs font-bold text-slate-555 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Contact Person Name
                </label>
                <input
                  id="partner-contact"
                  type="text"
                  required
                  name="contactPerson"
                  placeholder="e.g. Mr. S. K. Roy"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>
              <div>
                <label htmlFor="partner-audience" className="block text-xs font-bold text-slate-555 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Expected Audience Size
                </label>
                <input
                  id="partner-audience"
                  type="number"
                  required
                  name="expectedAudience"
                  placeholder="e.g. 150"
                  value={formData.expectedAudience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="partner-email" className="block text-xs font-bold text-slate-555 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  id="partner-email"
                  type="email"
                  required
                  name="email"
                  placeholder="e.g. contact@school.edu"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>
              <div>
                <label htmlFor="partner-phone" className="block text-xs font-bold text-slate-555 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Mobile Number
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>
            </div>

            <div>
              <label htmlFor="partner-message" className="block text-xs font-bold text-slate-555 dark:text-slate-400 uppercase tracking-wider mb-1">
                Partnership Scope / Special Requests
              </label>
              <textarea
                id="partner-message"
                name="message"
                required
                rows={4}
                placeholder="Detail the target audience demographics and the kind of session required..."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{isSubmitting ? "Submitting..." : "Submit Request"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </section>

    </main>
  );
}
