export const runtime = 'edge';
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, CheckCircle2, Clock, Users, Shield, HeartPulse, Home, GraduationCap, School, ShieldCheck, HelpCircle
} from "lucide-react";

const programsData: { [key: string]: any } = {
  "first-aid": {
    title: "CPR Hands-on Practice with Manikins",
    category: "Primary Emergency Care",
    badgeColor: "bg-red-50 text-red-700 border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30",
    audience: "Open to all Citizens, Families, RWAs",
    duration: "4 Hours (Practical)",
    objective: "To demystify medical emergency steps and build physical responder confidence.",
    icon: HeartPulse,
    heroImage: "/images/cpr-training.jpg",
    details: "Designed to remove the fear of medical emergencies, this hands-on workshop teaches simple physical skills that can sustain a heartbeat or stop blood loss before professional paramedics arrive. Bystanders are the critical first link in the Chain of Survival.",
    overview: "In an emergency, the first 10 minutes (the 'Golden Hour' start) decide the final outcome. This module equips students, community members, and professionals with the necessary skills to administer high-quality Cardiopulmonary Resuscitation (CPR) and address severe traumas.",
    curriculum: [
      { step: "Module 1", title: "Scene Safety & Assessment", desc: "Recognizing emergency signs, checking responsiveness, and securing the surrounding area before assisting." },
      { step: "Module 2", title: "Hands-Only CPR & AED", desc: "Correct hand positioning, chest compression rate (100-120 bpm), depth (2-2.4 inches), and using an Automated External Defibrillator." },
      { step: "Module 3", title: "Choking Management", desc: "Performing abdominal thrusts (Heimlich Maneuver) for adults, children, and infants." },
      { step: "Module 4", title: "Severe Bleeding Control", desc: "Applying direct pressure, pressure bandages, and deploying tactical tourniquets to stem arterial hemorrhage." }
    ],
    outcomes: [
      "Certified instructor-led training on CPR manikins.",
      "Hands-on practice using tourniquets for severe bleeding control.",
      "Managing pediatric choking incidents and recovery positions.",
      "Downloadable first aid quick-reference cards."
    ]
  },
  "road-safety": {
    title: "Road Safety & Trauma Care",
    category: "Traffic & Roadway Safety",
    badgeColor: "bg-blue-50 text-brand-blue border-brand-blue/10 dark:bg-slate-900 dark:text-brand-orange dark:border-slate-800",
    audience: "Motorists, Delivery Fleets, College Students",
    duration: "3 Hours",
    objective: "To teach defensive road behaviors and immediate crash-site responder protocols.",
    icon: Shield,
    heroImage: "/images/bystander-launch.jpg",
    details: "Road traffic accidents represent a massive share of trauma calls. We teach drivers how to respond quickly at a crash site, stem bleeding, and secure the airway of injured motorists while awaiting emergency services.",
    overview: "Bystanders often hesitate at road accident scenes due to fear of legal hassles or lack of medical knowledge. This program addresses both by teaching practical crash-site management under the protection of India's Good Samaritan guidelines.",
    curriculum: [
      { step: "Module 1", title: "Defensive Driving & Safety Codes", desc: "Speed management, blind spot awareness, helmet protocols, and emergency lane clearance." },
      { step: "Module 2", title: "Securing the Crash Site", desc: "How to position hazard signals, manage traffic, and prevent secondary accidents at the scene." },
      { step: "Module 3", title: "C-Spine Stabilization", desc: "Stabilizing the neck and head of a crash victim to prevent permanent spinal cord injury during extraction." },
      { step: "Module 4", title: "The Good Samaritan Law", desc: "Understanding legal rights that protect helpers from police questioning or hospital liability." }
    ],
    outcomes: [
      "Defensive driving protocols and understanding blind spots.",
      "How to secure a crash scene safely without causing secondary collisions.",
      "Legal awareness regarding Good Samaritan laws in India.",
      "Cervical spine stabilization basics for crash victims."
    ]
  },
  "home-safety": {
    title: "RWA Fire Safety Drill & LPG Safety Awareness",
    category: "Domestic Preparedness",
    badgeColor: "bg-orange-50 text-brand-orange border-brand-orange/10 dark:bg-orange-950/20 dark:text-brand-orange dark:border-orange-900/30",
    audience: "Homemakers, Families, Domestic Staff",
    duration: "2.5 Hours",
    objective: "To identify household hazards, handle gas leaks, and prevent fires.",
    icon: Home,
    heroImage: "/images/fire-safety.jpg",
    details: "Many emergencies happen within the home. This session is designed for families to audit their kitchens, electrical systems, and shared spaces to prevent common accidents, slips, LPG fires, and toxic exposures.",
    overview: "Home safety is often taken for granted. In this course, we teach residents how to secure their homes, identify potential hazards in daily utilities, and react immediately to kitchen fires, electrical surges, or choking incidents at home.",
    curriculum: [
      { step: "Module 1", title: "LPG Gas Leak Protocols", desc: "Step-by-step actions for gas leak detection, ventilation, and extinguishing small kitchen fires." },
      { step: "Module 2", title: "Electrical Safety & Fire Control", desc: "Understanding circuit overloads, using fire blankets, and deploying fire extinguishers." },
      { step: "Module 3", title: "Child & Elder Proofing", desc: "Preventing slips, child-proofing outlets, storing chemicals safely, and organizing home medicines." },
      { step: "Module 4", title: "First Aid Kit Auditing", desc: "What items must go in a home safety kit and how to maintain and check expiration dates." }
    ],
    outcomes: [
      "Interactive fire extinguisher deployment guide.",
      "Identifying electrical hazards and LPG gas leak emergency procedures.",
      "Child-proofing homes and managing pediatric safety.",
      "Building and maintaining a home first aid kit."
    ]
  },
  "school-programs": {
    title: "First Aid Training in High Schools",
    category: "Campus Initiatives",
    badgeColor: "bg-green-50 text-brand-green border-brand-green/10 dark:bg-green-950/20 dark:text-brand-green dark:border-green-900/30",
    audience: "Students (Classes 6-12) & Teachers",
    duration: "2 Hours",
    objective: "To build a safety mindset in young students through engaging modules.",
    icon: School,
    heroImage: "/images/school-training.jpg",
    details: "We believe safety habits start early. We partner with school administrations to integrate emergency safety drills and age-appropriate first aid definitions directly into student life.",
    overview: "Developing safety awareness in childhood saves lives. This program uses friendly, interactive models to teach children how to recognize danger, call emergency services, and perform basic wound care.",
    curriculum: [
      { step: "Module 1", title: "Emergency Helpline Drills", desc: "Teaching children how and when to call national helpline numbers (112, 102, 101) with clarity." },
      { step: "Module 2", title: "Minor Wound & Burn Care", desc: "Syllabus covering how to clean cuts, apply bandages, and immediate cooling steps for domestic burns." },
      { step: "Module 3", title: "School Bus Safety", desc: "Evacuation lines, entry/exit guidelines, and warning signals on road transports." },
      { step: "Module 4", title: "Classroom Safety Monitros", desc: "Appointing student safety monitors to assist teachers in safety drills." }
    ],
    outcomes: [
      "Age-appropriate animations and emergency helpline drills.",
      "School bus safety codes and evacuation practices.",
      "Basic first aid definitions and minor wound care instruction.",
      "Establishing junior safety monitors in classrooms."
    ]
  },
  "college-programs": {
    title: "University Trauma Seminar",
    category: "Campus Initiatives",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/30",
    audience: "University Students, NSS & NCC Cadets",
    duration: "3 Hours",
    objective: "To train student leaders who can drive peer road safety drives.",
    icon: GraduationCap,
    heroImage: "/images/university-seminar.jpg",
    details: "Universities represent a critical demographic. Our college programs focus on defensive driving, highway safety, and training student leaders to volunteer for local community safety workshops.",
    overview: "College students are most active on public roads. We empower NCC, NSS, and university groups with emergency protocols, enabling them to lead safety workshops and active responder drives in their respective cities.",
    curriculum: [
      { step: "Module 1", title: "Bystander Confidence Seminar", desc: "Overcoming panic and the psychological barrier to rescue action." },
      { step: "Module 2", title: "Trauma Care Simulation", desc: "Real-world mock simulation of road traffic accident responder drills." },
      { step: "Module 3", title: "Highway Safety Outreach", desc: "Teaching road traffic signage, highway rules, and blind-spot management." },
      { step: "Module 4", title: "Volunteer Leadership Setup", desc: "Setting up safety clubs on campus to conduct safety campaigns." }
    ],
    outcomes: [
      "Training of Trainers (ToT) model to cascade safety training.",
      "Organizing mock roadside help drives and safety walks.",
      "Active bystander certificates for participants.",
      "Engaging students in volunteer safety mapping."
    ]
  },
  "community-sessions": {
    title: "Community Safety Sessions",
    category: "Public Safety drives",
    badgeColor: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800",
    audience: "RWAs, Public Parks, Community Clubs",
    duration: "3 Hours",
    objective: "To organize residential complexes into self-reliant safety units.",
    icon: Users,
    heroImage: "/images/community-drill.jpg",
    details: "We work directly with Resident Welfare Associations (RWAs) to prepare community complexes. This covers geriatric emergency indicators, stroke signs, cardiac arrest protocols, and community evacuations.",
    overview: "A prepared neighborhood is a resilient neighborhood. This module works with RWAs to establish evacuation schedules, map fire safety equipment, and train residents in emergency care for senior citizens.",
    curriculum: [
      { step: "Module 1", title: "Geriatric Emergencies", desc: "Recognizing heart attacks, stroke protocols (FAST test), and elder fall care." },
      { step: "Module 2", title: "RWA Emergency Directories", desc: "Drafting building-level responder lists, fire marshal designations, and hospital routes." },
      { step: "Module 3", title: "Fire Safety Audits", desc: "Inspecting riser systems, keeping exits clear, and conducting mock building evacuations." },
      { step: "Module 4", title: "Earthquake & Grid Outages", desc: "Preparation steps for earthquake responses, storm safety, and prolonged power failure." }
    ],
    outcomes: [
      "Establishing resident emergency response directories.",
      "Mapping local hospitals and fire fighting equipment.",
      "Geriatric emergency care (heart attack signs, stroke management).",
      "Evacuation drills for earthquakes and electrical failure."
    ]
  }
};

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programsData[slug];

  if (!program) {
    notFound();
  }

  const Icon = program.icon;

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 min-h-screen font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24 pb-20">
      
      {/* Dynamic Program Hero */}
      <section className="py-16 px-6 bg-white dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-6xl mx-auto relative z-10 space-y-6">
          <Link
            href="/programs"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Programs</span>
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className={`text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border ${program.badgeColor}`}>
                {program.category}
              </span>
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tight leading-tight text-brand-dark dark:text-white">
                {program.title}
              </h1>
              <p className="text-slate-650 dark:text-slate-350 text-base leading-relaxed">
                {program.details}
              </p>
            </div>
            
            <div className="w-20 h-20 bg-brand-blue/5 dark:bg-slate-900 rounded-3xl border dark:border-slate-800 flex items-center justify-center text-brand-blue dark:text-brand-orange shrink-0 self-start md:self-center">
              <Icon className="w-10 h-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Program Content Detail Grid */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Core details & curriculum (Left) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Overview Card */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-200">Program Overview</h2>
              <p className="text-slate-600 dark:text-slate-350 text-sm md:text-base leading-relaxed text-balance-safe">
                {program.overview}
              </p>
            </div>
            
            {program.heroImage && (
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-video max-h-[420px] bg-slate-100 dark:bg-slate-900">
                <Image 
                  src={program.heroImage} 
                  alt={program.title} 
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Structured Modules Timeline */}
          <div className="space-y-6">
            <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-200">Curriculum Syllabus</h2>
            <div className="space-y-4">
              {program.curriculum.map((item: any, idx: number) => (
                <div key={idx} className="p-6 bg-white dark:bg-slate-900 border border-slate-250/50 dark:border-slate-800 rounded-2xl flex flex-col md:flex-row gap-4 hover:shadow-sm transition-all duration-300">
                  <div className="md:w-32 shrink-0">
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-brand-blue/5 text-brand-blue dark:text-brand-orange px-2.5 py-1 rounded-md border dark:border-slate-800 w-fit block">
                      {item.step}
                    </span>
                  </div>
                  <div className="space-y-1.5 flex-grow">
                    <h3 className="font-heading font-bold text-base text-brand-dark dark:text-slate-100">{item.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info panel & CTAs (Right) */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
          
          {/* Quick Specifications */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 space-y-6 shadow-sm">
            <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-white flex items-center">
              <ShieldCheck className="w-5 h-5 text-brand-orange mr-2 shrink-0" />
              <span>Program Details</span>
            </h3>
            
            <ul className="space-y-4 text-xs md:text-sm">
              <li className="flex justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-500 font-medium">Target Audience</span>
                <span className="font-semibold text-brand-dark dark:text-slate-200 text-right max-w-xs">{program.audience}</span>
              </li>
              <li className="flex justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-500 font-medium">Training Duration</span>
                <span className="font-semibold text-brand-dark dark:text-slate-200">{program.duration}</span>
              </li>
              <li className="flex justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-500 font-medium">Certification Option</span>
                <span className="font-semibold text-brand-green">Active Responder</span>
              </li>
              <li className="flex justify-between py-2.5">
                <span className="text-slate-500 font-medium">Sponsorship Fee</span>
                <span className="font-bold text-brand-orange">100% Free (NGO)</span>
              </li>
            </ul>

            <Link
              href="/partner-with-us"
              className="block w-full py-3.5 bg-brand-orange text-white text-center font-semibold rounded-2xl text-xs md:text-sm shadow-sm hover:shadow-md hover:bg-brand-orange/95 active:scale-95 transition-all"
            >
              Request Session
            </Link>
          </div>

          {/* Key Deliverables Card */}
          <div className="bg-slate-900 text-slate-350 rounded-3xl p-6 space-y-4 border border-slate-800">
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider">Key Takeaways</h4>
            <ul className="space-y-3 text-xs leading-relaxed">
              {program.outcomes.map((b: string, i: number) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange mr-2 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </section>

    </main>
  );
}
