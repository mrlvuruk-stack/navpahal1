"use client";

import { motion } from "framer-motion";
import { AlertCircle, HeartHandshake, Truck, Heart } from "lucide-react";

interface TimelineStep {
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  metricLabel: string;
  metricDesc: string;
}

const steps: TimelineStep[] = [
  {
    icon: AlertCircle,
    title: "Accident Occurs",
    subtitle: "The Critical First Minutes",
    description: "An unexpected road accident or medical emergency happens. Chaos and panic surround the scene. Professional emergency help is called, but will take 15–20 minutes to navigate traffic and arrive.",
    metric: "15 - 20 min",
    metricLabel: "Average Traffic Delay",
    metricDesc: "Average ambulance response time in congested urban traffic. This is the critical gap where bystander action is required."
  },
  {
    icon: HeartHandshake,
    title: "Citizen Responds",
    subtitle: "Active Bystander Intervention",
    description: "A trained citizen steps forward. Instead of standing by, they secure the area, perform basic triage, administer bleeding control, or deliver CPR. The Golden Hour is utilized to stabilize the casualty.",
    metric: "60 min",
    metricLabel: "The Golden Hour",
    metricDesc: "The critical window of time in which immediate bystander first-aid has the highest likelihood of preventing trauma death."
  },
  {
    icon: Truck,
    title: "Emergency Services Arrive",
    subtitle: "Seamless Professional Handover",
    description: "Ambulance crews arrive at the scene. Paramedics find a stabilized patient with active first aid applied, allowing them to instantly focus on advanced life support and secure hospital transfer.",
    metric: "3x",
    metricLabel: "Survival Multiplier",
    metricDesc: "Immediate bystander intervention (like CPR or pressure bandaging) triples the patient's survival rate before hospital arrival."
  },
  {
    icon: Heart,
    title: "Life Saved",
    subtitle: "The Power of Preparedness",
    description: "Because an ordinary citizen acted immediately, the patient reaches the trauma center alive. A family is preserved, a community is empowered, and another life is saved.",
    metric: "100%",
    metricLabel: "Community Readiness",
    metricDesc: "Our goal is a safety-trained responder in every household, school, and workplace to make survival a guarantee."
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

          const contentCard = (
            <div className="p-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 relative text-left">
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
          );

          const metricCard = (
            <div className="p-6 bg-slate-50/60 dark:bg-slate-900/20 border border-dashed border-slate-250 dark:border-slate-800 rounded-3xl w-full max-w-sm hover:border-brand-blue dark:hover:border-brand-orange transition-all duration-300 relative text-left">
              <span className="text-3xl font-heading font-extrabold text-brand-blue dark:text-brand-orange block mb-1">
                {step.metric}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                {step.metricLabel}
              </span>
              <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed">
                {step.metricDesc}
              </p>
            </div>
          );

          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
              className="flex flex-col md:flex-row items-center gap-8 md:gap-0"
            >
              {/* Left Column (Content on Even, Metric on Odd) */}
              <div className={`w-full md:w-1/2 flex order-2 md:order-1 ${isEven ? "md:justify-end md:pr-16" : "md:justify-end md:pr-16"}`}>
                {isEven ? contentCard : metricCard}
              </div>

              {/* Circle Marker */}
              <div className="relative flex items-center justify-center z-20 order-1 md:order-2">
                <div className="w-16 h-16 rounded-2xl bg-warm-off-white dark:bg-slate-950 border-2 border-brand-blue dark:border-brand-orange flex items-center justify-center text-brand-blue dark:text-brand-orange shadow-lg hover:scale-110 active:scale-95 transition-all duration-200">
                  <Icon className="w-7 h-7" />
                </div>
                {/* Visual pulse indicator for current/active states */}
                {index === 1 && (
                  <span className="absolute inset-0 rounded-2xl border border-brand-orange animate-ping opacity-70 scale-125 pointer-events-none" />
                )}
              </div>

              {/* Right Column (Metric on Even, Content on Odd) */}
              <div className={`w-full md:w-1/2 flex order-3 md:order-3 ${isEven ? "md:justify-start md:pl-16" : "md:justify-start md:pl-16"}`}>
                {isEven ? metricCard : contentCard}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

