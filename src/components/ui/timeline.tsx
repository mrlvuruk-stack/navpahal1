"use client";

import { motion } from "framer-motion";
import { AlertCircle, HeartHandshake, Truck, Heart } from "lucide-react";

interface TimelineItemProps {
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
  description: string;
  index: number;
}

const steps: Omit<TimelineItemProps, "index">[] = [
  {
    icon: AlertCircle,
    title: "Accident Occurs",
    subtitle: "The Critical First Minutes",
    description: "An unexpected road accident or medical emergency happens. Chaos and panic surround the scene. Professional emergency help is called, but will take 15–20 minutes to navigate traffic and arrive.",
  },
  {
    icon: HeartHandshake,
    title: "Citizen Responds",
    subtitle: "Active Bystander Intervention",
    description: "A trained citizen steps forward. Instead of standing by, they secure the area, perform basic triage, administer bleeding control, or deliver CPR. The Golden Hour is utilized to stabilize the casualty.",
  },
  {
    icon: Truck,
    title: "Emergency Services Arrive",
    subtitle: "Seamless Professional Handover",
    description: "Ambulance crews arrive at the scene. Paramedics find a stabilized patient with active first aid applied, allowing them to instantly focus on advanced life support and secure hospital transfer.",
  },
  {
    icon: Heart,
    title: "Life Saved",
    subtitle: "The Power of Preparedness",
    description: "Because an ordinary citizen acted immediately, the patient reaches the trauma center alive. A family is preserved, a community is empowered, and another life is saved.",
  },
];

export default function Timeline() {
  return (
    <div className="relative max-w-5xl mx-auto px-6 py-12">
      {/* Central Line (Desktop) */}
      <div className="absolute left-[50%] top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 hidden md:block transform -translate-x-1/2 z-0" />

      <div className="space-y-16 md:space-y-24 relative z-10">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
              className="flex flex-col md:flex-row items-center gap-8 md:gap-0"
            >
              {/* Left Content Column */}
              <div className={`w-full md:w-1/2 flex ${isEven ? "md:justify-end md:pr-16" : "order-last md:order-first md:justify-start md:pl-16 md:text-right"}`}>
                <div className={`p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm max-w-md hover:shadow-md transition-all duration-300 relative ${isEven ? "text-left" : "text-left md:text-right"}`}>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-orange mb-2">
                    Phase 0{index + 1}
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100 mb-1">
                    {step.title}
                  </h3>
                  <h4 className="font-heading font-medium text-sm text-brand-blue dark:text-brand-orange mb-4">
                    {step.subtitle}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Circle Marker Column */}
              <div className="relative flex items-center justify-center z-20">
                <div className="w-16 h-16 rounded-2xl bg-warm-off-white dark:bg-slate-950 border-2 border-brand-blue dark:border-brand-orange flex items-center justify-center text-brand-blue dark:text-brand-orange shadow-lg hover:scale-110 active:scale-95 transition-all duration-200">
                  <Icon className="w-7 h-7" />
                </div>
                {/* Visual pulse indicator for current/active states */}
                {index === 1 && (
                  <span className="absolute inset-0 rounded-2xl border border-brand-orange animate-ping opacity-70 scale-125 pointer-events-none" />
                )}
              </div>

              {/* Right Empty Spacer Column (for desktop layout alignment) */}
              <div className={`hidden md:block w-1/2 ${isEven ? "pl-16" : "pr-16"}`} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
