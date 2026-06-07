"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Mail, Phone, MapPin, ShieldAlert, CheckCircle, ArrowRight, Share2, Building2
} from "lucide-react";

function ContactContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"general" | "partnership">("general");

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "partnership") {
      setActiveTab("partnership");
    } else {
      setActiveTab("general");
    }
  }, [searchParams]);
  
  // General Inquiry Form State
  const [generalForm, setGeneralForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // Partnership Request Form State
  const [partnerForm, setPartnerForm] = useState({
    orgName: "",
    orgType: "School",
    contactPerson: "",
    email: "",
    phone: "",
    message: "",
    preferredDate: ""
  });

  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(false); // Reset submitting state
    setIsSubmitting(true);
    setSubmitSuccess("");
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: generalForm.name,
          email: generalForm.email,
          phone: generalForm.phone,
          organization: "Individual",
          inquiryType: "General",
          message: generalForm.message
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitSuccess("Thank you! Your inquiry has been received. Our team will get back to you shortly.");
        setGeneralForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setSubmitError(data.error || "Failed to submit. Please check your inputs.");
      }
    } catch (err) {
      setSubmitError("Failed to submit. Please check your internet connection.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess("");
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: partnerForm.contactPerson,
          email: partnerForm.email,
          phone: partnerForm.phone,
          organization: partnerForm.orgName,
          inquiryType: "Partnership",
          message: `Organization Type: ${partnerForm.orgType}\nPreferred Date: ${partnerForm.preferredDate}\nMessage: ${partnerForm.message}`
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitSuccess("Thank you! Your partnership proposal has been submitted. Our coordinators will contact you to schedule dates.");
        setPartnerForm({
          orgName: "",
          orgType: "School",
          contactPerson: "",
          email: "",
          phone: "",
          message: "",
          preferredDate: ""
        });
      } else {
        setSubmitError(data.error || "Failed to submit. Please check your inputs.");
      }
    } catch (err) {
      setSubmitError("Failed to submit. Please check your internet connection.");
      console.error(err);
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
            Connect With Us
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Let's prepare together.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Get in touch for general questions, media requests, or safety partnership proposals for your school, college, or housing community.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Contact Info & Details */}
        <aside className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Official Coordinates</span>
            <h2 className="font-heading font-bold text-3xl text-brand-dark dark:text-slate-100">Contact Information</h2>
            <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
              Have questions regarding our awareness campaigns or want to donate resources? Feel free to call or email us directly.
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-600 dark:text-slate-350">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 text-brand-blue dark:text-brand-orange flex items-center justify-center shrink-0 border dark:border-slate-850">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-brand-dark dark:text-slate-200">Indore Headquarters</strong>
                <span className="text-slate-500 dark:text-slate-450 text-xs">102, Orbit Mall, Vijay Nagar, Indore, Madhya Pradesh, 452010</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 text-brand-blue dark:text-brand-orange flex items-center justify-center shrink-0 border dark:border-slate-850">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-brand-dark dark:text-slate-200">Public Helpline Channels</strong>
                <a href="tel:+916263182822" className="text-brand-orange hover:underline text-xs block">+91 62631 82822</a>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-0.5">Mon-Sat, 9:00 AM to 6:00 PM</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 text-brand-blue dark:text-brand-orange flex items-center justify-center shrink-0 border dark:border-slate-850">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-brand-dark dark:text-slate-200">Email Support Desk</strong>
                <a href="mailto:navpahal.in@gmail.com" className="text-brand-orange hover:underline text-xs block">navpahal.in@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl space-y-3 shadow-sm">
            <h4 className="font-semibold text-sm flex items-center text-brand-dark dark:text-slate-200">
              <Share2 className="w-4 h-4 mr-2 text-brand-blue dark:text-brand-orange" /> Share Our Mission
            </h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              Help spread emergency response awareness by sharing our downloadable guides with your contacts on social media.
            </p>
          </div>
        </aside>

        {/* Right Side: Tabbed Form */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-blue dark:bg-brand-orange" />

          {/* Form Tabs Selector */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 pb-4 mb-8">
            <button
              onClick={() => { setActiveTab("general"); setSubmitSuccess(""); setSubmitError(""); }}
              className={`pb-2 text-sm font-semibold border-b-2 transition-all mr-6 ${
                activeTab === "general"
                  ? "border-brand-blue dark:border-brand-orange text-brand-blue dark:text-brand-orange"
                  : "border-transparent text-slate-400 dark:text-slate-500 hover:text-brand-dark dark:hover:text-slate-200"
              }`}
            >
              General Inquiry
            </button>
            <button
              onClick={() => { setActiveTab("partnership"); setSubmitSuccess(""); setSubmitError(""); }}
              className={`pb-2 text-sm font-semibold border-b-2 transition-all ${
                activeTab === "partnership"
                  ? "border-brand-blue dark:border-brand-orange text-brand-blue dark:text-brand-orange"
                  : "border-transparent text-slate-400 dark:text-slate-500 hover:text-brand-dark dark:hover:text-slate-200"
              }`}
            >
              Request Partnership
            </button>
          </div>

          {submitSuccess && (
            <div className="bg-green-50 dark:bg-green-955/20 border border-green-200 dark:border-green-900/30 text-green-700 dark:text-green-400 p-4 rounded-xl text-xs font-semibold mb-6 flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 shrink-0" />
              <span>{submitSuccess}</span>
            </div>
          )}

          {submitError && (
            <div className="bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-755 dark:text-red-400 p-4 rounded-xl text-xs font-semibold mb-6 flex items-center">
              <ShieldAlert className="w-4 h-4 mr-2 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Tab 1: General Inquiry Form */}
          {activeTab === "general" && !submitSuccess && (
            <form onSubmit={handleGeneralSubmit} className="space-y-4">
              <div>
                <label htmlFor="gen-name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Your Name</label>
                <input
                  id="gen-name"
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={generalForm.name}
                  onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gen-email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    id="gen-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={generalForm.email}
                    onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label htmlFor="gen-phone" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Phone Number</label>
                  <input
                    id="gen-phone"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={generalForm.phone}
                    onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="gen-message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Your Message</label>
                <textarea
                  id="gen-message"
                  required
                  rows={4}
                  placeholder="Ask us anything about our programs, materials, or how to get involved..."
                  value={generalForm.message}
                  onChange={(e) => setGeneralForm({ ...generalForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Submit Inquiry"}
              </button>
            </form>
          )}

          {/* Tab 2: Partnership Form */}
          {activeTab === "partnership" && !submitSuccess && (
            <form onSubmit={handlePartnerSubmit} className="space-y-4">
              <div>
                <label htmlFor="part-org-name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Institution / Organization Name
                </label>
                <input
                  id="part-org-name"
                  type="text"
                  required
                  placeholder="e.g. Greenwood Public School / Apex Society"
                  value={partnerForm.orgName}
                  onChange={(e) => setPartnerForm({ ...partnerForm, orgName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="part-org-type" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Organization Type</label>
                  <select
                    id="part-org-type"
                    value={partnerForm.orgType}
                    onChange={(e) => setPartnerForm({ ...partnerForm, orgType: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  >
                    <option>School</option>
                    <option>College</option>
                    <option>NGO</option>
                    <option>Police Department</option>
                    <option>Residential Community</option>
                    <option>Government Body</option>
                    <option>Corporate Partner</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="part-date" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Preferred Date</label>
                  <input
                    id="part-date"
                    type="date"
                    required
                    value={partnerForm.preferredDate}
                    onChange={(e) => setPartnerForm({ ...partnerForm, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="part-contact" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Contact Person</label>
                  <input
                    id="part-contact"
                    type="text"
                    required
                    placeholder="Name"
                    value={partnerForm.contactPerson}
                    onChange={(e) => setPartnerForm({ ...partnerForm, contactPerson: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label htmlFor="part-email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Email</label>
                  <input
                    id="part-email"
                    type="email"
                    required
                    placeholder="email@domain.com"
                    value={partnerForm.email}
                    onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label htmlFor="part-phone" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Phone</label>
                  <input
                    id="part-phone"
                    type="tel"
                    required
                    placeholder="Phone"
                    value={partnerForm.phone}
                    onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="part-message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Message / Requirements</label>
                <textarea
                  id="part-message"
                  required
                  rows={4}
                  placeholder="Tell us about your organization and how we can collaborate (e.g. number of students, desired topics)..."
                  value={partnerForm.message}
                  onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Submitting..." : "Submit Partnership Proposal"}
              </button>
            </form>
          )}
        </section>

      </div>

    </main>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-sans">Loading contact form...</div>}>
      <ContactContent />
    </Suspense>
  );
}
