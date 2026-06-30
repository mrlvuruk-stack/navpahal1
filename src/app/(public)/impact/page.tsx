"use client";

import { useEffect, useState } from "react";
import { 
  CheckCircle, Shield, Award, Users, HeartPulse, Sparkles, Building, Presentation
} from "lucide-react";
import Counter from "@/components/ui/counter";

// Achievements defined dynamically inside component

const successStories = [
  {
    title: "First Aid in Action: A Bystander Intervention",
    subject: "Sameer Verma (Student Volunteer)",
    story: "In October 2025, Sameer witnessed a road crash involving an auto-rickshaw and a motorcycle on the Ring Road. Applying bleed-control techniques he learned just two weeks prior at our DU campus drive, he stabilized a severe leg laceration using a clean cloth compression before the ambulance arrived. Paramedics confirmed his prompt action prevented severe shock.",
    meta: "Ring Road Trauma Handover, Oct 2025"
  },
  {
    title: "Choking Emergency in Sector 15 Noida",
    subject: "Meenakshi Joshi (Homemaker)",
    story: "During a neighborhood gathering, a toddler choked on a small play counter. Meenakshi, who had attended our Home Safety & Choking Response Session a month prior, immediately performed back blows and chest thrusts as trained. Within seconds, the obstruction was safely cleared, resolving the emergency before professional medical crews reached the society gate.",
    meta: "Residential Society Intervention, Nov 2025"
  }
];

export default function Impact() {
  const [stats, setStats] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats");
        const data = await res.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const getStatDisplay = (id: string) => {
    const stat = stats.find((s) => s.id === id);
    if (!stat) return "0";
    return stat.value.toLocaleString();
  };

  const achievements = [
    {
      title: `${getStatDisplay("stat-1")} First Responders Prepared`,
      desc: "We are launching practical drills to give citizens the actual muscle memory needed to administer CPR and manage severe bleeding.",
      icon: HeartPulse,
      color: "text-brand-orange bg-brand-orange/5 dark:bg-brand-orange/10"
    },
    {
      title: `${getStatDisplay("stat-4")} Institutional Partnerships`,
      desc: "Working to partner with traffic police departments, NSS groups, schools, and housing RWAs to standardise safety training.",
      icon: Building,
      color: "text-brand-blue bg-brand-blue/5 dark:bg-brand-orange/10 dark:text-brand-orange"
    },
    {
      title: `${getStatDisplay("stat-3")} Active Safety Volunteers`,
      desc: "Building a directory of certified safety advocates who will distribute flyers, coordinate local workshops, and run drills.",
      icon: Users,
      color: "text-brand-green bg-brand-green/5 dark:bg-brand-green/10"
    }
  ];

  const displayStats = stats.length > 0 ? stats : [
    { id: "stat-1", name: "Citizens Reached", value: 0, suffix: "", iconName: "Users" },
    { id: "stat-2", name: "Sessions Conducted", value: 0, suffix: "", iconName: "Presentation" },
    { id: "stat-3", name: "Volunteers Registered", value: 0, suffix: "", iconName: "Heart" },
    { id: "stat-4", name: "Communities Impacted", value: 0, suffix: "", iconName: "Building" }
  ];

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Social Impact
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Measurable change in public safety.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Every session we run reduces the response gap. Through structured first aid, road safety drills, and volunteer training, we create safety nets directly where people live.
          </p>
        </div>
      </section>

      {/* Dynamic Numbers Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayStats.map((s) => (
            <div key={s.id} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm text-center space-y-2 hover:shadow-md transition-shadow">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                {s.name}
              </span>
              <strong className="text-4xl md:text-5xl font-heading font-extrabold text-brand-blue dark:text-brand-orange block">
                <Counter end={s.value} suffix={s.suffix} />
              </strong>
            </div>
          ))}
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Milestones</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark dark:text-slate-100">Key pillars of public success.</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Our primary goals focus on bystander competence and school campaigns.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((ach) => {
              const Icon = ach.icon;
              return (
                <div key={ach.title} className="bg-white dark:bg-slate-900 p-8 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl space-y-4 shadow-sm">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ach.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">{ach.title}</h3>
                  <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed">{ach.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real Success Stories */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Safety In Action</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark dark:text-slate-100">Bystanders who saved lives.</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Real reports from training attendees who applied first aid in emergency situations.</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 text-center space-y-4 shadow-sm">
          <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed">
            Training programs are commencing across Indore and regional districts. Verified first responder intervention reports and success stories will be documented here as our network of prepared citizens grows.
          </p>
        </div>
      </section>

      {/* Future Impact Goals */}
      <section className="py-24 px-6 bg-brand-dark dark:bg-slate-900 text-white rounded-3xl max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange flex items-center justify-center">
            <Sparkles className="w-4 h-4 mr-1.5" /> Future Roadmap
          </span>
          
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">Our 2026-2027 Goals</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-xs pt-4">
            <div className="p-5 bg-slate-900/60 dark:bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <strong className="text-brand-orange text-sm block">100,000 Responders</strong>
              <p className="text-slate-400 dark:text-slate-300 leading-relaxed">Scaling program chapters to reach Tier-2 towns and rural highway corridors with first aid clinics.</p>
            </div>
            
            <div className="p-5 bg-slate-900/60 dark:bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <strong className="text-brand-orange text-sm block">Traffic Police Integration</strong>
              <p className="text-slate-400 dark:text-slate-300 leading-relaxed">Collaborating on highway traffic posts to run hands-on CPR refresher clinics for drivers.</p>
            </div>

            <div className="p-5 bg-slate-900/60 dark:bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <strong className="text-brand-orange text-sm block">Regional Languages</strong>
              <p className="text-slate-400 dark:text-slate-300 leading-relaxed">Translating our toolkits, pocket guides, and video modules into Hindi, Punjabi, and regional dialects.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
