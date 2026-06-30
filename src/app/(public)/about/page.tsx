"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, Award, Shield, Eye, Flame, Compass, BookOpen, HeartHandshake, School, GraduationCap, Heart } from "lucide-react";
import { motion } from "framer-motion";

const coreValues = [
  {
    icon: Shield,
    title: "Citizen Empowerment",
    description: "We believe in equipping everyday bystanders with the skills, confidence, and tools required to intervene during medical emergencies.",
    color: "text-brand-blue bg-brand-blue/5 dark:bg-brand-orange/10 dark:text-brand-orange"
  },
  {
    icon: Flame,
    title: "Rapid Readiness",
    description: "Every second counts in trauma. Our training focuses on swift assessment and immediate execution of life-saving measures.",
    color: "text-brand-orange bg-brand-orange/5 dark:bg-brand-orange/10"
  },
  {
    icon: Compass,
    title: "Community Ownership",
    description: "We organize local safety networks so neighborhoods, schools, and offices become self-reliant hubs of safety.",
    color: "text-brand-green bg-brand-green/5 dark:bg-brand-green/10"
  }
];

const team = [
  {
    name: "Dr. Anirudh Sen",
    role: "Chief Medical Advisor",
    specialty: "Trauma Care Specialist",
    bio: "Ex-AIIMS Trauma Wing lead with 15+ years of experience training paramedic forces and emergency bystanders.",
  },
  {
    name: "Meera Deshmukh",
    role: "Program Coordinator",
    specialty: "Community Engagement",
    bio: "Pioneered RWA neighborhood responder drills and school awareness modules across Delhi-NCR.",
  },
  {
    name: "Sgt. Rajesh Kumar (Retd.)",
    role: "Road Safety Director",
    specialty: "Defensive Driving Instructor",
    bio: "Former traffic officer dedicated to training youth on crash site securing and rescue logistics.",
  }
];


export default function About() {
  const [stats, setStats] = useState<any[]>([]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await fetch("/api/stats");
        const data = await res.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (err) {
        console.error("Failed to load stats on About page", err);
      }
    };
    loadStats();
  }, []);

  const getStatDisplay = (id: string) => {
    const stat = stats.find((s) => s.id === id);
    if (!stat || stat.value === 0) return "0";
    return `${stat.value.toLocaleString()}+`;
  };

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* About Page Mockup Layout */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (Content & Pillars) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
                ABOUT NAVPAHAL
              </span>
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tight leading-tight">
                <span className="text-brand-orange">Building a Safer,</span>{" "}
                <span className="text-brand-green block sm:inline">Stronger Society</span>
              </h1>
              <p className="text-slate-650 dark:text-slate-350 text-sm md:text-base leading-relaxed text-balance-safe">
                NavPahal is a citizen-led movement dedicated to creating a culture of safety, responsibility, and preparedness. We empower communities with life-saving knowledge and practical skills to act in emergencies and build a better tomorrow, together.
              </p>
            </div>

            {/* 4 Pillars Icon Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
              
              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue flex items-center justify-center rounded-2xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-dark dark:text-slate-100">Citizen-Driven</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-snug">Built by citizens, for citizens.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-green/10 text-brand-green flex items-center justify-center rounded-2xl">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-dark dark:text-slate-100">Life-Focused</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-snug">Every action aims to save lives.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue flex items-center justify-center rounded-2xl">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-dark dark:text-slate-100">Knowledge First</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-snug">Awareness leads to preparedness.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-green/10 text-brand-green flex items-center justify-center rounded-2xl">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-dark dark:text-slate-100">Together We Can</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-snug">Stronger communities create a safer nation.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column (CPR Photograph) */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-205 dark:border-slate-800 shadow-md aspect-[16/10] sm:aspect-[4/3] bg-slate-50 dark:bg-slate-900">
            <Image 
              src="/images/cpr-training.jpg" 
              alt="NavPahal CPR Practical Training" 
              width={800}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* Our Local Footprint & Impact Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange animate-pulse">
              Our Local Footprint
            </span>
            <h3 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100">
              Active & Grounded in Indore
            </h3>
            <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed">
              NavPahal is a grass-roots initiative born in Indore, Madhya Pradesh. We focus our energy on practical safety training where it matters most—in our local neighborhoods, schools, and colleges. By partnering with institutions like DAVV Nalanda Campus, residential societies like Shalimar Township, and major venues like the Abhay Prashal Auditorium, we ensure everyday citizens learn life-saving skills right where they live, work, and study.
            </p>
          </div>

          {/* Metric Grid Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-5 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-1 hover:shadow-sm transition-all duration-200">
              <span className="text-2xl font-heading font-extrabold text-brand-blue dark:text-brand-orange block">
                {getStatDisplay("stat-1")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Citizens Trained</span>
              <p className="text-[10px] text-slate-500 leading-snug">Everyday bystanders equipped with CPR & first-aid skills.</p>
            </div>
            
            <div className="p-5 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-1 hover:shadow-sm transition-all duration-200">
              <span className="text-2xl font-heading font-extrabold text-brand-green block">
                {getStatDisplay("stat-2")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Local Workshops</span>
              <p className="text-[10px] text-slate-500 leading-snug">Conducted across housing societies and offices in Indore.</p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-1 hover:shadow-sm transition-all duration-200">
              <span className="text-2xl font-heading font-extrabold text-brand-green block">
                {getStatDisplay("stat-3")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Active Responders</span>
              <p className="text-[10px] text-slate-500 leading-snug">Registered local volunteers ready to assist and educate.</p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-1 hover:shadow-sm transition-all duration-200">
              <span className="text-2xl font-heading font-extrabold text-brand-blue dark:text-brand-orange block">
                {getStatDisplay("stat-4")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Partners Engaged</span>
              <p className="text-[10px] text-slate-500 leading-snug">Schools, colleges, and resident welfare groups associated.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Alternating layouts) */}
      <section className="py-20 px-6 bg-brand-dark dark:bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div className="p-8 bg-slate-900/55 dark:bg-slate-950/40 rounded-3xl border border-slate-800/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl">Our Mission</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              To empower citizens with accessible emergency response resources and practical first aid training, reducing trauma deaths and building a culture of responsibility on India's roads and in homes.
            </p>
          </div>

          <div className="p-8 bg-slate-900/55 dark:bg-slate-950/40 rounded-3xl border border-slate-800/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/15 text-brand-blue flex items-center justify-center mb-4">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl">Our Vision</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              An India where no citizen dies on a road or in a home simply because a bystander stood waiting. We envision a prepared nation where safety awareness is a core citizen skill.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Safety Creed</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark dark:text-slate-200">The values that guide us.</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Every workshop and resource we create is built around three core values.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="bg-white dark:bg-slate-900 p-8 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${val.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">{val.title}</h3>
                <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leadership / Advisory Team */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Our Team</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark dark:text-slate-200">Guiding the mission forward.</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Medical advisors and community organizers who shape our educational training modules.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-200">{member.name}</h3>
                    <span className="text-xs font-bold text-brand-blue dark:text-brand-orange uppercase block">{member.role}</span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 block">{member.specialty}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="bg-brand-blue dark:bg-slate-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-blue/80 dark:from-slate-950 dark:to-slate-900/60 opacity-90" />
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl leading-tight">
              Ready to create safety impact?
            </h2>
            <p className="text-white/80 dark:text-slate-300 text-sm leading-relaxed">
              Join our active community responder directory, register for safety courses in your district, or arrange a campus safety session.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/volunteer" className="px-6 py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-2xl text-sm transition-all active:scale-95 shadow-md">
                Become a Volunteer
              </Link>
              <Link href="/contact?type=partnership" className="px-6 py-3.5 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-2xl text-sm transition-all active:scale-95">
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
