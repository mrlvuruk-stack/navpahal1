"use client";

import { useState } from "react";
import { 
  HeartPulse, Shield, Home, GraduationCap, School, Users, CheckCircle, HelpCircle, X, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const programs = [
  {
    id: "first-aid",
    title: "CPR Hands-on Practice with Manikins",
    icon: HeartPulse,
    category: "Primary Emergency Care",
    badgeColor: "bg-red-50 text-red-700 border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30",
    audience: "Open to all Citizens, Families, RWAs",
    duration: "4 Hours (Practical)",
    objective: "To demystify medical emergency steps and build physical responder confidence.",
    benefits: [
      "Certified instructor-led training on CPR manikins.",
      "Hands-on practice using tourniquets for severe bleeding control.",
      "Managing pediatric choking incidents and recovery positions.",
      "Free downloadable first aid quick-reference cards."
    ],
    details: "This is our core program. Designed to remove the fear of medical emergencies, we teach simple physical skills that can sustain a heartbeat or stop blood loss before professional paramedics arrive."
  },
  {
    id: "road-safety",
    title: "Road Safety & Trauma Care",
    icon: Shield,
    category: "Traffic & Roadway Safety",
    badgeColor: "bg-blue-50 text-brand-blue border-brand-blue/10 dark:bg-slate-900 dark:text-brand-orange dark:border-slate-800",
    audience: "Motorists, Delivery Fleets, College Students",
    duration: "3 Hours",
    objective: "To teach defensive road behaviors and immediate crash-site responder protocols.",
    benefits: [
      "Defensive driving protocols and understanding blind spots.",
      "How to secure a crash scene safely without causing secondary collisions.",
      "Legal awareness regarding Good Samaritan laws in India.",
      "Cervical spine stabilization basics for crash victims."
    ],
    details: "Road traffic accidents represent a massive share of trauma calls. We teach drivers how to respond quickly at a crash site, stem bleeding, and secure the airway of injured motorists while awaiting emergency services."
  },
  {
    id: "home-safety",
    title: "RWA Fire Safety Drill & LPG Safety Awareness",
    icon: Home,
    category: "Domestic Preparedness",
    badgeColor: "bg-orange-50 text-brand-orange border-brand-orange/10 dark:bg-orange-950/20 dark:text-brand-orange dark:border-orange-900/30",
    audience: "Homemakers, Families, Domestic Staff",
    duration: "2.5 Hours",
    objective: "To identify household hazards, handle gas leaks, and prevent fires.",
    benefits: [
      "Interactive fire extinguisher deployment guide.",
      "Identifying electrical hazards and LPG gas leak emergency procedures.",
      "Child-proofing homes and managing pediatric safety.",
      "Building and maintaining a home first aid kit."
    ],
    details: "Many emergencies happen within the home. This session is designed for families to audit their kitchens, electrical systems, and shared spaces to prevent common accidents, slips, LPG fires, and toxic exposures."
  },
  {
    id: "school-programs",
    title: "First Aid Training in High Schools",
    icon: School,
    category: "Campus Initiatives",
    badgeColor: "bg-green-50 text-brand-green border-brand-green/10 dark:bg-green-950/20 dark:text-brand-green dark:border-green-900/30",
    audience: "Students (Classes 6-12) & Teachers",
    duration: "2 Hours",
    objective: "To build a safety mindset in young students through engaging modules.",
    benefits: [
      "Age-appropriate animations and emergency helpline drills.",
      "School bus safety codes and evacuation practices.",
      "Basic first aid definitions and minor wound care instruction.",
      "Establishing junior safety monitors in classrooms."
    ],
    details: "We believe safety habits start early. We partner with school administrations to integrate emergency safety drills and age-appropriate first aid definitions directly into student life."
  },
  {
    id: "college-programs",
    title: "University Trauma Seminar",
    icon: GraduationCap,
    category: "Campus Initiatives",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/30",
    audience: "University Students, NSS & NCC Cadets",
    duration: "3 Hours",
    objective: "To train student leaders who can drive peer road safety drives.",
    benefits: [
      "Training of Trainers (ToT) model to cascade safety training.",
      "Organizing mock roadside help drives and safety walks.",
      "Active bystander certificates for participants.",
      "Engaging students in volunteer safety mapping."
    ],
    details: "Universities represent a critical demographic. Our college programs focus on defensive driving, highway safety, and training student leaders to volunteer for local community safety workshops."
  },
  {
    id: "community-sessions",
    title: "Community Safety Sessions",
    icon: Users,
    category: "Public Safety drives",
    badgeColor: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800",
    audience: "RWAs, Public Parks, Community Clubs",
    duration: "3 Hours",
    objective: "To organize residential complexes into self-reliant safety units.",
    benefits: [
      "Establishing resident emergency response directories.",
      "Mapping local hospitals and fire fighting equipment.",
      "Geriatric emergency care (heart attack signs, stroke management).",
      "Evacuation drills for earthquakes and electrical failure."
    ],
    details: "We work directly with Resident Welfare Associations (RWAs) to prepare community complexes. This covers geriatric emergency indicators, stroke signs, cardiac arrest protocols, and community evacuations."
  }
];

const faqs = [
  { q: "Is there any fee for booking a safety session?", a: "No, NavPahal is a public awareness initiative. All our awareness programs and sessions for schools, colleges, and residential societies are conducted completely free of charge." },
  { q: "Who conducts these training workshops?", a: "Our programs are designed and delivered by certified medical first responders, traffic safety advisors, and trauma specialists with active field experience." },
  { q: "Does the school session include hands-on CPR?", a: "For high school students (classes 9-12), we include CPR manikin demonstrations and physical compression drills. For younger classes, we focus on emergency calling, basic hazard avoidance, and minor first aid." },
  { q: "How long in advance do we need to book a session?", a: "Due to high volume, we request institutions to submit booking requests at least 3 to 4 weeks in advance of their preferred date." }
];

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    institutionName: "",
    contactPerson: "",
    email: "",
    phone: "",
    participantsCount: "",
    preferredDate: "",
    programId: "",
    message: ""
  });
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openBookingModal = (prog: any) => {
    setSelectedProgram(prog);
    setFormData((prev) => ({ ...prev, programId: prog.title }));
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const typeMap = selectedProgram?.id === "school-programs" ? "School" : 
                      selectedProgram?.id === "college-programs" ? "College" : 
                      selectedProgram?.id === "community-sessions" ? "Community" : "Partnership";

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          organization: formData.institutionName,
          inquiryType: typeMap,
          message: `Program Selected: ${formData.programId}\nExpected Participants: ${formData.participantsCount}\nPreferred Date: ${formData.preferredDate}\nMessage: ${formData.message}`
        })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitSuccess("Your booking request has been submitted successfully. Our team will review the availability and email you soon.");
        setFormData({
          institutionName: "",
          contactPerson: "",
          email: "",
          phone: "",
          participantsCount: "",
          preferredDate: "",
          programId: "",
          message: ""
        });
        setTimeout(() => {
          setIsModalOpen(false);
          setSubmitSuccess("");
        }, 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Hero Section */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            What We Do
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Safety modules for every community.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Explore our curriculum of practical first aid, defensive driving safety, and community hazard drills. Fully customizable for schools, universities, and residential areas.
          </p>
        </div>
      </section>

      {/* Program Categories Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {programs.map((prog) => {
            const Icon = prog.icon;
            return (
              <div key={prog.id} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange flex items-center justify-center border dark:border-slate-800">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border ${prog.badgeColor}`}>
                      {prog.category}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100">{prog.title}</h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex space-x-4">
                      <span>Target: <strong>{prog.audience}</strong></span>
                      <span>&bull;</span>
                      <span>Duration: <strong>{prog.duration}</strong></span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                    {prog.details}
                  </p>

                  <div className="space-y-2.5">
                    <strong className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Key Outcomes:</strong>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {prog.benefits.map((b, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-brand-green mr-2 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 italic">No registration fee</span>
                  <button
                    onClick={() => openBookingModal(prog)}
                    className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-xs transition-all hover:shadow-sm"
                  >
                    Request Safety Session
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Answers</span>
            <h2 className="font-heading font-bold text-3xl text-brand-dark dark:text-slate-100">Frequently Asked Questions</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Have queries about scheduling or syllabus? We have answers.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full px-6 py-4 text-left font-semibold text-brand-dark dark:text-slate-200 flex items-center justify-between hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
                >
                  <span className="flex items-center text-sm md:text-base">
                    <HelpCircle className="w-4 h-4 text-brand-orange mr-2.5 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-slate-600 dark:text-slate-350 text-xs md:text-sm border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden relative z-10"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange" />
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">Request Safety Workshop</h3>
                  <span className="text-xs text-brand-blue dark:text-brand-orange font-semibold">{selectedProgram.title}</span>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-dark dark:hover:text-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitSuccess ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-950/20 text-brand-green flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">Request Submitted!</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-w-sm mx-auto">
                    {submitSuccess}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      School / College / Society Name
                    </label>
                    <input
                      type="text"
                      required
                      name="institutionName"
                      placeholder="e.g. Greenwood Academy RWA"
                      value={formData.institutionName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        required
                        name="contactPerson"
                        placeholder="Your Name"
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Selected Program
                      </label>
                      <input
                        type="text"
                        disabled
                        value={formData.programId}
                        className="w-full px-4 py-2 border border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/60 text-slate-550 dark:text-slate-400 rounded-xl text-sm cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        name="email"
                        placeholder="name@school.edu"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Expected Audience Size
                      </label>
                      <input
                        type="number"
                        required
                        name="participantsCount"
                        placeholder="e.g. 150"
                        value={formData.participantsCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Special Requests / Notes
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Any specific hazards you want us to cover..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Session Request"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
}
