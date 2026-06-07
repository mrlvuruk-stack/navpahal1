"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, ShieldAlert, Heart, Calendar, Users, Building, Shield, CheckCircle2, ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";
import Counter from "@/components/ui/counter";
import Timeline from "@/components/ui/timeline";

export default function Home() {
  const [stats, setStats] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsRes, eventsRes] = await Promise.all([
          fetch("/api/stats"),
          fetch("/api/events")
        ]);
        const statsData = await statsRes.json();
        const eventsData = await eventsRes.json();
        
        if (statsData.success) setStats(statsData.data);
        if (eventsData.success) {
          const upcoming = eventsData.data
            .filter((e: any) => e.status === "Upcoming")
            .slice(0, 3);
          setUpcomingEvents(upcoming);
        }
      } catch (err) {
        console.error("Error loading home page dynamic data", err);
      }
    };
    loadData();
  }, []);

  const displayStats = stats.length > 0 ? stats : [
    { id: "stat-1", name: "Citizens Reached", value: 0, suffix: "", iconName: "Users" },
    { id: "stat-2", name: "Sessions Conducted", value: 0, suffix: "", iconName: "Presentation" },
    { id: "stat-3", name: "Volunteers Registered", value: 0, suffix: "", iconName: "Heart" },
    { id: "stat-4", name: "Communities Impacted", value: 0, suffix: "", iconName: "Building" }
  ];

  return (
    <main className="overflow-hidden bg-warm-off-white dark:bg-slate-950 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. IMMERSIVE HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
        {/* Abstract editorial background grids & glow rings */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[20%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-brand-blue/5 dark:bg-brand-orange/5 blur-3xl" />
          <div className="absolute bottom-[10%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-brand-orange/5 dark:bg-brand-blue/5 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-brand-blue/5 dark:bg-brand-orange/10 border border-brand-blue/10 dark:border-brand-orange/20 px-4 py-1.5 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue dark:text-brand-orange">
                Public awareness initiative
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading font-extrabold text-5xl md:text-7xl leading-[1.05] tracking-tight text-brand-dark dark:text-slate-100"
            >
              Every Citizen <br />
              <span className="text-brand-blue dark:text-brand-orange">Can Save a Life.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-350 font-normal leading-relaxed max-w-xl text-balance-safe"
            >
              Empowering communities with emergency preparedness, first aid awareness, and road safety education before professional help arrives.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link
                href="/volunteer"
                className="px-8 py-4 bg-brand-orange text-white font-semibold rounded-2xl hover:bg-brand-orange/95 shadow-md hover:shadow-lg transition-all text-center flex items-center justify-center space-x-2 group active:scale-95"
              >
                <span>Become a Volunteer</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/programs"
                className="px-8 py-4 border border-brand-blue/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur text-brand-blue dark:text-slate-200 font-semibold rounded-2xl hover:bg-white/95 dark:hover:bg-slate-900 transition-all text-center flex items-center justify-center space-x-2 active:scale-95"
              >
                <span>Explore Programs</span>
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl p-6 md:p-8 overflow-hidden aspect-[4/3] sm:aspect-[4/5] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between text-brand-dark dark:text-white"
            >
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
              
              <div className="relative z-10 w-full flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 flex-grow mb-6">
                <Image 
                  src="/images/logo.png" 
                  alt="NavPahal Logo" 
                  width={220}
                  height={220}
                  priority
                  className="max-w-full h-auto max-h-[165px] md:max-h-[220px] object-contain"
                />
              </div>
              
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded-md border border-brand-orange/10 w-fit block">Safety First</span>
                <h3 className="font-heading font-bold text-lg md:text-xl leading-tight text-slate-800 dark:text-slate-150">
                  "The first 10 minutes at an emergency scene decide the final outcome."
                </h3>
                <div className="h-0.5 w-12 bg-brand-orange" />
                <p className="text-slate-500 dark:text-slate-400 text-xs">
                  - Medical Trauma Protocol Directive
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MISSION STORY SECTION (NARRATIVE EDITORIAL LAYOUT) */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Raison D'être
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-dark dark:text-slate-100 leading-tight">
              Bridging the critical response gap.
            </h2>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
              NavPahal was founded to empower ordinary citizens. We believe safety shouldn't be a privilege of trained professionals alone; basic survival knowledge belongs in every household, school, and neighborhood.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div className="border-l-4 border-brand-blue pl-6 space-y-3">
              <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">The Survival Awareness Gap</h3>
              <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
                Over 70% of trauma fatalities on roads occur because bystanders lack the basic confidence and knowledge to secure an airway or stem arterial bleeding during the "Golden Hour."
              </p>
            </div>

            <div className="border-l-4 border-brand-orange pl-6 space-y-3">
              <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">A Citizen-First Response</h3>
              <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
                When an emergency strikes, professional services are bound by traffic and dispatch delays. An informed bystander already at the scene is the single most effective link in the chain of survival.
              </p>
            </div>

            <div className="border-l-4 border-brand-green pl-6 space-y-3">
              <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">Sustainable Impact</h3>
              <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
                By conducting structured school workshops, college seminars, and residential drills, we create safety networks directly in local communities. Over 45,000 citizens have already joined our campaigns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AWARENESS JOURNEY SECTION */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-slate-950/20">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Interactive Journey
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-brand-dark dark:text-slate-100">
            The Chain of Survival
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            See how basic bystander action transforms a potential tragedy into a saved life, step by step.
          </p>
        </div>

        <Timeline />
      </section>

      {/* 4. PROGRAM SHOWCASE (ASYMMETRICAL LAYOUTS) */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-100 dark:border-slate-800 pb-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Educational Programs</span>
              <h2 className="font-heading font-extrabold text-4xl text-brand-dark dark:text-slate-100">Our Key Pillars of Impact</h2>
            </div>
            <Link href="/programs" className="text-sm font-semibold text-brand-blue dark:text-brand-orange hover:underline inline-flex items-center mt-4 md:mt-0">
              View Program Details <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Asymmetrical grid design */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* First Aid: Large asymmetric card */}
            <div className="md:col-span-8 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 md:p-12 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-brand-blue/5 dark:bg-slate-950 text-brand-blue dark:text-brand-orange px-3 py-1 rounded-full w-fit inline-block border dark:border-slate-800">
                  Primary Initiative
                </span>
                <h3 className="font-heading font-bold text-3xl text-brand-dark dark:text-slate-100">First Aid & CPR Preparedness</h3>
                <p className="text-slate-600 dark:text-slate-350 text-sm max-w-2xl leading-relaxed">
                  Hands-on training sessions focused on managing choking, severe blood loss, splinting fractures, and performing Cardiopulmonary Resuscitation (CPR). We demystify emergency medicine for everyday people.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex space-x-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>Objective: Save Lives</span>
                  <span>Duration: 4 Hours</span>
                </div>
                <Link href="/programs" className="w-10 h-10 bg-brand-blue dark:bg-brand-orange text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Road Safety: Vertical asymmetric card */}
            <div className="md:col-span-4 bg-brand-blue dark:bg-slate-900/50 text-white rounded-3xl p-8 border border-brand-blue/10 dark:border-slate-800 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-white/10 dark:bg-slate-900 text-brand-orange px-3 py-1 rounded-full w-fit inline-block">
                  Roadway Outreach
                </span>
                <h3 className="font-heading font-bold text-2xl">Road Safety Education</h3>
                <p className="text-white/80 dark:text-slate-300 text-xs leading-relaxed">
                  Educating motorists and pedestrians on traffic discipline, helmet and seatbelt protocols, and emergency vehicle lane clearance.
                </p>
              </div>
              <Link href="/programs" className="mt-8 text-xs font-bold text-brand-orange hover:underline inline-flex items-center">
                Learn Safety Rules <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

            {/* Institutional: Box 1 */}
            <div className="md:col-span-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-slate-200 dark:bg-slate-850 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full w-fit inline-block">
                  Schools & Colleges
                </span>
                <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">Student Safety Seminars</h3>
                <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed">
                  Partnering with educational campuses to deliver safety drills, fire exit planning, and active responder workshops to youngsters.
                </p>
              </div>
              <Link href="/contact?type=partnership" className="mt-6 text-xs font-semibold text-brand-blue dark:text-brand-orange hover:underline">
                Book Campus Session
              </Link>
            </div>

            {/* Home Safety: Box 2 */}
            <div className="md:col-span-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-slate-200 dark:bg-slate-850 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full w-fit inline-block">
                  Domestic Safety
                </span>
                <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">Home Safety Audits</h3>
                <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed">
                  Teaching households to recognize domestic hazards, handle LPG gas leaks, plan fire safety, and maintain a home first aid kit.
                </p>
              </div>
              <Link href="/programs" className="mt-6 text-xs font-semibold text-brand-blue dark:text-brand-orange hover:underline">
                Read Home Guide
              </Link>
            </div>

            {/* Community Sessions: Box 3 */}
            <div className="md:col-span-4 bg-brand-orange text-white rounded-3xl p-8 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-white/10 text-white px-3 py-1 rounded-full w-fit inline-block">
                  RWA Drives
                </span>
                <h3 className="font-heading font-bold text-xl">Neighborhood Drills</h3>
                <p className="text-white/80 dark:text-slate-200 text-xs leading-relaxed">
                  Conducting emergency simulation exercises inside residential neighborhoods and apartment complexes for collective community defense.
                </p>
              </div>
              <Link href="/contact?type=partnership" className="mt-6 text-xs font-bold text-white hover:underline">
                Book Society Drill
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* 5. IMPACT VISUALIZATION */}
      <section className="py-20 px-6 bg-brand-dark text-slate-300 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Measurable Social Impact</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">Our Numbers Speak for Our Work.</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every workshop conducted, every student trained, and every volunteer registered represents another advocate for public safety in India.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-6 md:gap-10">
            {displayStats.map((stat, i) => (
              <div key={stat.id} className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800">
                <span className="text-slate-400 text-xs font-bold block mb-1.5 uppercase tracking-wide">{stat.name}</span>
                <span className="text-4xl md:text-5xl font-heading font-extrabold text-white">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VOLUNTEER EXPERIENCE SECTION (NARRATIVE JOURNEY) */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900/40 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue dark:text-brand-orange">Application Journey</span>
              <h3 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100">How to join our ranks:</h3>
              
              <ul className="space-y-5 text-sm">
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                  <div>
                    <strong className="block text-brand-dark dark:text-slate-200">Submit Application</strong>
                    <span className="text-slate-500 dark:text-slate-400 text-xs">Complete the 3-minute form with your availability, skills, and city.</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                  <div>
                    <strong className="block text-brand-dark dark:text-slate-200">Attend Briefing</strong>
                    <span className="text-slate-500 dark:text-slate-400 text-xs">Join our virtual responder orientation call to understand safety guidelines.</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                  <div>
                    <strong className="block text-brand-dark dark:text-slate-200">Get Deployed</strong>
                    <span className="text-slate-500 dark:text-slate-400 text-xs">Coordinate safety drives, school workshops, or distribute guides in your local area.</span>
                  </div>
                </li>
              </ul>
              <Link href="/volunteer" className="block text-center py-3.5 bg-brand-blue dark:bg-brand-orange hover:bg-brand-blue/95 text-white font-semibold rounded-2xl text-sm transition-all shadow-sm">
                Apply Online Now
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Bystander Action</span>
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-brand-dark dark:text-slate-100 leading-tight">
              Action starts with ordinary citizens.
            </h2>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
              Volunteers are the backbone of NavPahal. From college students coordinating campus road shows to doctors volunteering to run CPR clinics, every single person helps drive the initiative. You don't need a medical degree—you just need the willingness to help.
            </p>
            <div className="pt-4 grid grid-cols-2 gap-4 text-xs font-bold text-brand-dark dark:text-slate-200">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Certificate of Service</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>CPR Training Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Community Impact Role</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Flexible Deployment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENTS & ACTIVITIES (MAGAZINE STYLE LAYOUT) */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/10 border-y dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 dark:border-slate-850 pb-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Safety In Action</span>
              <h2 className="font-heading font-extrabold text-4xl text-brand-dark dark:text-slate-100">Upcoming Workshops & Campaigns</h2>
            </div>
            <Link href="/events" className="text-sm font-semibold text-brand-blue dark:text-brand-orange hover:underline inline-flex items-center mt-4 md:mt-0">
              View All Campaigns <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Large Event card */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="relative aspect-[16/9] bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 border-b border-slate-100 dark:border-slate-800/80">
                <Image 
                  src="/images/bleeding-clinic.jpg" 
                  alt="Golden Hour Responder Training Campaign" 
                  width={600}
                  height={340}
                  className="max-h-full max-w-full object-contain rounded-2xl"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase">
                    <span>Workshop</span>
                    <span>&bull;</span>
                    <span>Indore</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100 hover:text-brand-blue dark:hover:text-brand-orange transition-colors">
                    <Link href="/events/golden-hour-responder-training">Golden Hour Responder Training</Link>
                  </h3>
                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed line-clamp-3">
                    Learn hands-on CPR, severe bleeding control using tourniquets, and emergency recovery positions. Taught by certified medical first responders.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end text-xs text-slate-500 dark:text-slate-400">
                  <Link href="/events" className="font-bold text-brand-blue dark:text-brand-orange hover:underline flex items-center">
                    Register Details <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Smaller Supporting events list */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 hover:shadow-md transition-all flex flex-col justify-between flex-grow">
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase">
                    <span>College Session</span>
                    <span>&bull;</span>
                    <span>DU Campus</span>
                  </div>
                  <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-200 hover:text-brand-blue dark:hover:text-brand-orange transition-colors">
                    <Link href="/events/youth-road-safety-action">Youth Road Safety Action Forum</Link>
                  </h4>
                  <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed line-clamp-2">
                    An interactive seminar focusing on defensive driving, traffic safety codes, and bystander action.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end text-[11px] text-slate-500 dark:text-slate-400 mt-4">
                  <Link href="/events" className="font-bold text-brand-blue dark:text-brand-orange hover:underline">Register Now</Link>
                </div>
              </div>

              <div className="bg-slate-900 dark:bg-slate-950 text-slate-300 rounded-3xl p-6 hover:shadow-md transition-all flex flex-col justify-between flex-grow">
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase">
                    <span>Workshop Archive</span>
                    <span>&bull;</span>
                    <span>Indore</span>
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white">
                    Home Hazard & Fire Safety Workshop
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                    Completed seminar for domestic safety, LPG gas leak response, and neighborhood safety audits.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 mt-4">
                  <span>Status: Completed</span>
                  <Link href="/gallery" className="font-bold text-brand-orange hover:underline">View Photos</Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 8. COMMUNITY GALLERY (MASONRY GRID STYLE) */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">NavPahal in Action</span>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-brand-dark dark:text-slate-100">Community Impact in Frames</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Candid snaps of safety drills, hands-on CPR practice, school campaigns, and neighborhood awareness drives.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            
            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/school-training.jpg" 
                alt="First Aid Training in High Schools" 
                width={400}
                height={300}
                className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">First Aid Training in High Schools</span>
              </div>
            </div>

            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/cpr-training.jpg" 
                alt="CPR Hands-on Practice with Manikins" 
                width={400}
                height={400}
                className="w-full h-auto object-cover aspect-[1] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">CPR Hands-on Practice with Manikins</span>
              </div>
            </div>

            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/community-drill.jpg" 
                alt="Community safety drill in Vijay Nagar, Indore" 
                width={400}
                height={500}
                className="w-full h-auto object-cover aspect-[4/5] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">Community safety drill in Vijay Nagar, Indore</span>
              </div>
            </div>

            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/bystander-launch.jpg" 
                alt="NavPahal Bystander Campaign Launch" 
                width={400}
                height={300}
                className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">NavPahal Bystander Campaign Launch</span>
              </div>
            </div>

            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/fire-safety.jpg" 
                alt="RWA fire safety drill & LPG safety awareness" 
                width={400}
                height={300}
                className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">RWA fire safety drill & LPG safety awareness</span>
              </div>
            </div>

            <div className="masonry-item relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <Image 
                src="/images/bleeding-clinic.jpg" 
                alt="Bleeding Control Clinic" 
                width={400}
                height={300}
                className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                <span className="relative z-10 text-xs font-semibold text-white text-center">Bleeding Control Clinic</span>
              </div>
            </div>

          </div>

          <div className="text-center pt-4">
            <Link href="/gallery" className="px-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-brand-dark dark:text-slate-200 text-sm font-semibold rounded-xl transition-all inline-block">
              Explore Complete Gallery
            </Link>
          </div>
        </div>
      </section>


      {/* 10. FINAL CTA SECTION */}
      <section className="py-24 px-6 bg-brand-blue dark:bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-brand-orange/15 blur-[120px] translate-x-1/3 -translate-y-1/3" />
        
        <div className="max-w-5xl mx-auto w-full relative z-10 text-center space-y-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Make an Impact Today
          </span>
          
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Prepared Communities Save Lives.
          </h2>
          
          <p className="text-white/80 dark:text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Your neighborhood, school, or college could be next. Support our campaign by joining as a volunteer or booking an awareness workshop for your institution.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/volunteer"
              className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-2xl text-center transition-all shadow-md active:scale-95"
            >
              Join NavPahal Today
            </Link>
            <Link
              href="/contact?type=partnership"
              className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-2xl text-center transition-all active:scale-95"
            >
              Request Safety Session
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
