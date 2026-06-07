export const runtime = 'edge';
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, Calendar, Clock, MapPin, Users, ShieldAlert, Award, UserCheck, Share2 
} from "lucide-react";
import { db } from "@/lib/db";
import EventRegistrationForm from "./registration-form";

// Server Component in Next.js 15
export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const events = await db.getEvents();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const isFull = event.registeredCount >= event.maxParticipants;
  const isPast = new Date(event.eventDate) < new Date();

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 min-h-screen font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24 pb-20">
      
      {/* Event Header Banner */}
      <section className="relative py-16 px-6 bg-white dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-6xl mx-auto relative z-10 space-y-6">
          <Link
            href="/events"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Campaigns</span>
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange px-2.5 py-1 rounded-md border border-brand-blue/10 dark:border-slate-800">
                  {event.eventType}
                </span>
                {isPast ? (
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-slate-100 text-slate-500 px-2.5 py-1 rounded-md border border-slate-200">
                    Completed
                  </span>
                ) : isFull ? (
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-orange-100 text-brand-orange px-2.5 py-1 rounded-md">
                    Seats Full
                  </span>
                ) : (
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-green-50 text-brand-green px-2.5 py-1 rounded-md border border-brand-green/20">
                    Seats Available
                  </span>
                )}
              </div>
              
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tight leading-tight text-brand-dark dark:text-white">
                {event.title}
              </h1>
              
              <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm">
                Organized by <strong>{event.organizer}</strong> &bull; Campaign status: {event.status}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Layout */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Event details, description, guidelines (Left) */}
        <div className="lg:col-span-7 space-y-12">
          
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-200">About the Campaign</h2>
            <p className="text-slate-650 dark:text-slate-300 text-sm md:text-base leading-relaxed text-balance-safe">
              {event.description}
            </p>
          </div>

          <div className="p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-250/50 dark:border-slate-800 rounded-3xl space-y-6 shadow-sm">
            <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100 flex items-center">
              <Award className="w-5 h-5 text-brand-orange mr-2 shrink-0" />
              <span>Workshop Agenda & Guidelines</span>
            </h3>
            
            <ul className="space-y-4 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 mr-3 shrink-0" />
                <span>Please arrive 15 minutes before the scheduled start time for seating.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 mr-3 shrink-0" />
                <span>Certification of attendance will be issued upon completion of all modules.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 mr-3 shrink-0" />
                <span>CPR drills are conducted on adult-sized manikins under trainer oversight.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 mr-3 shrink-0" />
                <span>Emergency guidelines handouts and checklists will be distributed.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Panel & Form (Right) */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          
          {/* Quick Stats Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 space-y-6 shadow-sm">
            <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-white">
              Campaign Coordinates
            </h3>
            
            <div className="space-y-4 text-xs md:text-sm">
              {event.eventDate && (
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-brand-orange mr-3.5 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-800 dark:text-slate-200">Date</strong>
                    <span className="text-slate-500 dark:text-slate-450">{event.eventDate}</span>
                  </div>
                </div>
              )}
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-brand-orange mr-3.5 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-800 dark:text-slate-200">Time</strong>
                  <span className="text-slate-500 dark:text-slate-450">{event.startTime} - {event.endTime}</span>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-brand-orange mr-3.5 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-800 dark:text-slate-200">Venue</strong>
                  <span className="text-slate-500 dark:text-slate-450">{event.venue}, {event.city}</span>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-5 h-5 text-brand-orange mr-3.5 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-800 dark:text-slate-200">Attendance Capacity</strong>
                  <span className="text-slate-500 dark:text-slate-450">
                    {event.registeredCount} Registered / {event.maxParticipants} Seats ({event.maxParticipants - event.registeredCount} Left)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-white mb-4">
              {isPast ? "Registration Closed" : isFull ? "Seats Full" : "Reserve Your Seat"}
            </h3>
            
            {isPast ? (
              <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border dark:border-slate-850 rounded-2xl text-center text-xs text-slate-500">
                This workshop has been successfully completed. Browse other upcoming safety campaigns.
              </div>
            ) : isFull ? (
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 rounded-2xl text-center text-xs text-brand-orange">
                All seats are currently booked. Please email us at navpahal.in@gmail.com to join the waiting list.
              </div>
            ) : (
              <EventRegistrationForm eventId={event.id} eventTitle={event.title} />
            )}
          </div>
        </div>

      </section>

    </main>
  );
}
