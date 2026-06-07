"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Calendar, MapPin, Clock, ShieldAlert, CheckCircle, X, ChevronRight, Users
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: ""
  });
  const [regSuccess, setRegSuccess] = useState("");
  const [regError, setRegError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      if (data.success) {
        setEvents(data.data || []);
      }
    } catch (err) {
      console.error("Failed to load events", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openRegModal = (evt: any) => {
    setSelectedEvent(evt);
    setRegError("");
    setRegSuccess("");
    setIsRegModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setRegSuccess("");
    setRegError("");
    try {
      const res = await fetch("/api/events/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: selectedEvent.id,
          eventTitle: selectedEvent.title,
          ...formData
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRegSuccess("Successfully registered! You will receive a confirmation email and reminder coordinates.");
        setFormData({ fullName: "", email: "", phone: "", organization: "" });
        fetchEvents();
        setTimeout(() => {
          setIsRegModalOpen(false);
          setRegSuccess("");
        }, 4000);
      } else {
        setRegError(data.error || "Failed to register. Please check your inputs.");
      }
    } catch (err) {
      setRegError("Failed to register. Please check your internet connection.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const upcomingEvents = events.filter((e) => e.status === "Upcoming");
  const pastEvents = events.filter((e) => e.status === "Completed" || e.status === "Cancelled");

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Safety Campaigns
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Safety drills & training programs.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Join our upcoming responder workshops, college road safety summits, and local CPR training clinics. Save a seat and learn to save lives.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400">
          <div className="w-8 h-8 rounded-full border-2 border-brand-blue border-t-transparent animate-spin mb-4" />
          <span>Loading workshops calendar...</span>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
          
          {/* Upcoming Section */}
          <div className="space-y-10">
            <h2 className="font-heading font-bold text-3xl text-brand-dark dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-4">
              Upcoming Workshops & Drives ({upcomingEvents.length})
            </h2>

            {upcomingEvents.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-slate-500 dark:text-slate-400 text-sm">
                No upcoming sessions listed currently. Check back soon or request a workshop for your society.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {upcomingEvents.map((evt) => (
                  <div key={evt.id} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div className="p-6 md:p-8 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange px-2.5 py-1 rounded-md border border-brand-blue/10 dark:border-slate-800">
                          {evt.eventType}
                        </span>
                        
                        {evt.registeredCount >= evt.maxParticipants && (
                          <span className="text-[10px] font-bold text-brand-orange uppercase">Full</span>
                        )}
                      </div>

                      <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-100 leading-tight hover:text-brand-blue dark:hover:text-brand-orange transition-colors">
                        <Link href={`/events/${evt.slug}`}>{evt.title}</Link>
                      </h3>

                      <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed line-clamp-3">
                        {evt.description}
                      </p>

                      <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {evt.eventDate && (
                          <div className="flex items-center">
                            <Calendar className="w-3.5 h-3.5 text-brand-orange mr-2 shrink-0" />
                            <span>{evt.eventDate}</span>
                          </div>
                        )}
                        <div className="flex items-center">
                          <Clock className="w-3.5 h-3.5 text-brand-orange mr-2 shrink-0" />
                          <span>{evt.startTime} - {evt.endTime}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-3.5 h-3.5 text-brand-orange mr-2 shrink-0" />
                          <span className="truncate">{evt.venue}, {evt.city}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                        <Users className="w-4 h-4 mr-1.5 text-brand-blue dark:text-brand-orange" />
                        <span>{evt.registeredCount} Registered</span>
                      </div>
                      
                      <button
                        onClick={() => openRegModal(evt)}
                        disabled={evt.registeredCount >= evt.maxParticipants}
                        className="px-4 py-2.5 bg-brand-orange hover:bg-brand-orange/95 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-all active:scale-95 disabled:pointer-events-none"
                      >
                        {evt.registeredCount >= evt.maxParticipants ? "Seats Full" : "Register Seat"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Section */}
          <div className="space-y-10">
            <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-4">
              Campaign Archives (Completed Sessions)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastEvents.map((evt) => (
                <div key={evt.id} className="bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm opacity-80 flex flex-col justify-between hover:opacity-100 transition-opacity">
                  <div className="space-y-3">
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded border dark:border-slate-800">
                      {evt.eventType}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-slate-700 dark:text-slate-200">{evt.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">{evt.description}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-4">
                    <span>Completed: {evt.eventDate}</span>
                    <span className="text-brand-green font-bold flex items-center">
                      <CheckCircle className="w-3.5 h-3.5 mr-1" /> Success
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Registration Modal Overlay */}
      <AnimatePresence>
        {isRegModalOpen && selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRegModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden relative z-10"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange" />
              
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">Register Seat</h3>
                  <span className="text-xs text-brand-blue dark:text-brand-orange font-semibold">{selectedEvent.title}</span>
                </div>
                <button
                  onClick={() => setIsRegModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-dark dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {regSuccess ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-950/20 text-brand-green flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">Registration Confirmed!</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                    {regSuccess}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="p-6 space-y-4">
                  {regError && (
                    <div className="bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold flex items-center" role="alert">
                      <ShieldAlert className="w-4 h-4 mr-2 shrink-0" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="reg-fullName" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      id="reg-fullName"
                      type="text"
                      required
                      name="fullName"
                      placeholder="e.g. Sameer Verma"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      id="reg-email"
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
                    <label htmlFor="reg-phone" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-organization" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Institution / Organization
                    </label>
                    <input
                      id="reg-organization"
                      type="text"
                      name="organization"
                      placeholder="e.g. Greenwood College (Optional)"
                      value={formData.organization}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? "Processing..." : "Confirm Seat Reservation"}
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
