"use client";

import { useState } from "react";
import { 
  Heart, Shield, Award, Calendar, CheckCircle2, ChevronRight, ChevronLeft, CheckCircle, ShieldAlert
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const benefits = [
  {
    icon: Award,
    title: "CPR & Trauma Training",
    desc: "Every volunteer receives free certified First Aid & CPR training from trauma specialists."
  },
  {
    icon: Shield,
    title: "Certificate of Service",
    desc: "Get official credentials and recommendation letters for college credits or corporate CSR."
  },
  {
    icon: Calendar,
    title: "Flexible Deployment",
    desc: "Choose from weekend neighborhood drills, school workshops, or distributing guides online."
  }
];

export default function Volunteer() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [validationError, setValidationError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "Indore",
    age: "",
    occupation: "Student",
    skills: "",
    availability: "Weekends",
    motivation: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValidationError("");
    setSubmitError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    setValidationError("");
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.phone || !formData.age) {
        setValidationError("Please complete all required fields in Step 1.");
        return;
      }
    }
    if (step === 2) {
      if (!formData.occupation || !formData.availability) {
        setValidationError("Please complete all required fields in Step 2.");
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setValidationError("");
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setSubmitError("");
    if (!formData.motivation) {
      setValidationError("Please enter your motivation to volunteer.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitSuccess("Your application has been received! Our coordinators will email you details for the upcoming orientation.");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          city: "Indore",
          age: "",
          occupation: "Student",
          skills: "",
          availability: "Weekends",
          motivation: ""
        });
        setStep(4);
      } else {
        setSubmitError(data.error || "Failed to submit application. Please check your inputs.");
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
            Join Our Ranks
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Become a safety volunteer.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            You don't need a medical background. Learn CPR, gain public safety skills, and deploy inside your school, college, or housing community to save lives.
          </p>
        </div>
      </section>

      {/* Benefits & Form Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Why Volunteer & Benefits */}
        <section className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Get Involved</span>
            <h2 className="font-heading font-bold text-3xl text-brand-dark dark:text-slate-100">Why volunteer with NavPahal?</h2>
            <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
              Every citizen equipped with safety awareness is an active life-saving link. By volunteering, you directly help bridge the response gap in your neighborhood.
            </p>
          </div>

          <div className="space-y-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 text-brand-blue dark:text-brand-orange flex items-center justify-center shrink-0 mt-1 border dark:border-slate-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-brand-dark dark:text-slate-200">{b.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-0.5">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Side: Multi-step form container */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-brand-blue dark:bg-brand-orange" />
          
          <div className="flex items-center justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-brand-orange uppercase block">Application Form</span>
              <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">
                {step === 1 ? "1. Personal Information" : 
                 step === 2 ? "2. Skills & Availability" : 
                 step === 3 ? "3. Statement of Intent" : "4. Application Status"}
              </h3>
            </div>
            
            {step < 4 && (
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                Step {step} of 3
              </span>
            )}
          </div>

          {validationError && (
            <div className="bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold mb-6 flex items-center" role="alert">
              <ShieldAlert className="w-4 h-4 mr-2 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {submitError && (
            <div className="bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-755 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold mb-6 flex items-center" role="alert">
              <ShieldAlert className="w-4 h-4 mr-2 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* Step 1: Personal Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    name="fullName"
                    placeholder="e.g. Sameer Verma"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Mobile Number</label>
                    <input
                      id="phone"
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">City</label>
                    <select
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    >
                      <option>Indore</option>
                      <option>Bhopal</option>
                      <option>Ujjain</option>
                      <option>Dewas</option>
                      <option>Gwalior</option>
                      <option>Jabalpur</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="age" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Age</label>
                    <input
                      id="age"
                      type="number"
                      required
                      name="age"
                      placeholder="e.g. 21"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full mt-6 py-3 bg-brand-blue hover:bg-brand-blue/95 text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center space-x-1"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 2: Background Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="occupation" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Occupation</label>
                  <select
                    id="occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  >
                    <option>Student</option>
                    <option>Software Engineer</option>
                    <option>Medical Professional</option>
                    <option>Teacher / Educator</option>
                    <option>Corporate Employee</option>
                    <option>Self Employed</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="skills" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Special Skills / Interests (Optional)</label>
                  <input
                    id="skills"
                    type="text"
                    name="skills"
                    placeholder="e.g. CPR Trained, Social Media, Public Speaking"
                    value={formData.skills}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label htmlFor="availability" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Availability</label>
                  <select
                    id="availability"
                    name="availability"
                    value={formData.availability}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  >
                    <option>Weekends</option>
                    <option>Weekdays</option>
                    <option>Flexible</option>
                    <option>Evenings</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-xl text-sm transition-all flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="py-3 bg-brand-blue hover:bg-brand-blue/95 text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center space-x-1"
                  >
                    <span>Continue</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Motivation & Submit */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="motivation" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Why do you want to volunteer for NavPahal?
                  </label>
                  <textarea
                    id="motivation"
                    required
                    name="motivation"
                    rows={4}
                    placeholder="Briefly share your motivation to participate in public emergency preparedness..."
                    value={formData.motivation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  <input id="confirm-details" type="checkbox" required className="mt-0.5 shrink-0 focus:ring-brand-orange" />
                  <label htmlFor="confirm-details" className="cursor-pointer">I confirm that the details provided are correct and I am willing to participate in orientation calls.</label>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-xl text-sm transition-all flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleSubmit}
                    className="py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center space-x-1 shadow-sm active:scale-95 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Success Message */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-950/20 text-brand-green flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-6 h-6" />
                </div>
                
                <h4 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-100">Application Submitted!</h4>
                
                <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
                  {submitSuccess}
                </p>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold rounded-xl text-xs transition-colors"
                >
                  Submit Another Application
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </div>

    </main>
  );
}
