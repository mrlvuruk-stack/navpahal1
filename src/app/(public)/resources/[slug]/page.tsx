export const runtime = 'edge';
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, Calendar, Clock, Share2, FileText, Download, ShieldAlert, CheckCircle2 
} from "lucide-react";

interface Article {
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
  checklistTitle: string;
  checklistItems: string[];
  pdfName: string;
}

const articlesData: { [key: string]: Article } = {
  "demystifying-the-good-samaritan-law-in-india": {
    title: "Demystifying the Good Samaritan Law in India",
    category: "Legal Safety",
    readTime: "5 min read",
    date: "May 24, 2026",
    author: "Legal Cell, NavPahal",
    excerpt: "Many bystanders stay back during traffic crashes due to fear of police hassle or legal liabilities. Here is how the Good Samaritan Law completely protects you.",
    paragraphs: [
      "In India, thousands of road accident victims lose their lives every year because bystanders hesitate to help. The primary reason for this hesitation is the fear of legal complications, harassment by police, detention at hospitals, and prolonged court proceedings.",
      "To resolve this, the Supreme Court of India approved the 'Good Samaritan Guidelines' which were subsequently enacted into law. A Good Samaritan is defined as a person who, in good faith, voluntarily and without expectation of any reward, renders emergency medical or non-medical care to a victim at the scene of an accident.",
      "Under this law, a bystander who helps a victim is completely immune from any civil or criminal liability. You cannot be forced to disclose your name, phone number, or personal details, nor can you be forced to pay admission fees at hospitals."
    ],
    checklistTitle: "Your Good Samaritan Rights",
    checklistItems: [
      "No Personal Disclosure Required: You can leave the hospital immediately after dropping the casualty; you are not required to give your address or contact info.",
      "Protection from Police Questioning: Police cannot compel you to become a witness or attend court hearings. Disclosure of identity is strictly optional.",
      "Zero Admission Charges: Hospitals cannot demand admission charges or delay treatment of a trauma victim brought by a helper.",
      "Protection from Civil/Criminal Liability: You cannot be sued or prosecuted for any action taken in good faith to save a life."
    ],
    pdfName: "Good_Samaritan_Law_Guidelines.pdf"
  },
  "golden-hour-cpr-why-bystander-compressions-matter": {
    title: "Golden Hour CPR: Why bystander compressions matter",
    category: "First Aid Tips",
    readTime: "7 min read",
    date: "June 02, 2026",
    author: "Dr. A. K. Roy, Trauma Consultant",
    excerpt: "Learn how active bystander chest compressions deliver oxygenated blood to the brain and sustain life during the crucial ten minutes before a medical ambulance arrives.",
    paragraphs: [
      "When a person suffers a sudden cardiac arrest, their heart stops pumping blood to the brain and other organs. Within just 4 to 6 minutes, brain cells begin to die due to lack of oxygen. Permanent brain damage occurs soon after, followed by clinical death.",
      "Bystander CPR (Cardiopulmonary Resuscitation) is the single most effective action that bridges this gap. By performing high-quality chest compressions, you act as a manual heart pumps, moving oxygenated blood to the brain and keeping vital organs alive until professional paramedics arrive with defibrillators.",
      "Performing 'Hands-Only' CPR—pushing hard and fast in the center of the chest—is highly effective and much simpler than traditional CPR, removing the need for mouth-to-mouth rescue breaths."
    ],
    checklistTitle: "Hands-Only CPR Protocol",
    checklistItems: [
      "Verify Responsiveness: Tap the victim on the shoulders and shout 'Are you okay?' to check for signs of life.",
      "Call for Rescue: Shout for help, dial emergency helplines (112 or 102), and request an AED (Automated External Defibrillator).",
      "Correct Hand Position: Place the heel of one hand on the center of the chest (lower half of breastbone) and interlock the other hand on top.",
      "Push Hard and Fast: Compress the chest at a rate of 100-120 beats per minute (to the beat of 'Staying Alive') at a depth of 2 to 2.4 inches. Allow full chest recoil after each push."
    ],
    pdfName: "Bystander_CPR_Quick_Card.pdf"
  },
  "lpg-gas-leaks-immediate-home-responder-checklist": {
    title: "LPG Gas Leaks: Immediate home responder checklist",
    category: "Home Safety",
    readTime: "4 min read",
    date: "May 15, 2026",
    author: "NavPahal Fire Safety Wing",
    excerpt: "What should you do immediately if you detect the distinct smell of an LPG gas leak? Learn the correct steps to protect your kitchen and family.",
    paragraphs: [
      "Liquefied Petroleum Gas (LPG) is a common domestic utility in Indian households. While safe when handled correctly, leaks from faulty regulators, rubber tubes, or unclosed stove burners can accumulate in closed kitchens and create a highly explosive environment.",
      "LPG is heavier than air, meaning it sinks and accumulates near the floor, in cupboards, and under shelves. The slightest spark—even from switching on an exhaust fan or lighting a match—can ignite the accumulated gas and cause a devastating explosion.",
      "Knowing what NOT to do during a gas leak is just as important as knowing what to do. Fast, calm, and correct bystander actions protect your family from disaster."
    ],
    checklistTitle: "Immediate Action Checklist",
    checklistItems: [
      "Do NOT Touch Switches: Do not turn electrical appliances, lights, or exhaust fans ON or OFF. Do not plug or unplug devices. Sparks inside switches can trigger explosions.",
      "Close the Source: Immediately turn off the LPG stove burner knobs and close the main cylinder regulator valve.",
      "Ventilate the Area: Open all doors, windows, and ventilators to allow fresh air to dilute and sweep out the gas. Do NOT turn on exhaust fans.",
      "Evacuate and Call: If the leak is heavy or cannot be stopped, evacuate all residents immediately, remain in the open, and call the gas emergency helpline (1906)."
    ],
    pdfName: "LPG_Gas_Safety_Checklist.pdf"
  }
};

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articlesData[slug];

  if (!article) {
    notFound();
  }

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 min-h-screen font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24 pb-20">
      
      {/* Article Header */}
      <section className="py-16 px-6 bg-white dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <Link
            href="/resources"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Learning Library</span>
          </Link>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span className="text-brand-blue dark:text-brand-orange">{article.category}</span>
              <span>&bull;</span>
              <span>{article.readTime}</span>
            </div>
            
            <h1 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight leading-tight text-brand-dark dark:text-white">
              {article.title}
            </h1>
            
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
              <span>By {article.author} &bull; Published: {article.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 px-6 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Main Text Content */}
        <article className="md:col-span-8 space-y-8 text-slate-650 dark:text-slate-300">
          <p className="text-base font-semibold leading-relaxed text-slate-800 dark:text-slate-100 italic">
            "{article.excerpt}"
          </p>

          <div className="space-y-6 text-sm md:text-base leading-relaxed">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Action Checklist Block */}
          <div className="p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-250/65 dark:border-slate-800 rounded-3xl space-y-5">
            <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-white flex items-center">
              <CheckCircle2 className="w-5 h-5 text-brand-orange mr-2 shrink-0" />
              <span>{article.checklistTitle}</span>
            </h3>
            
            <ul className="space-y-3.5 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              {article.checklistItems.map((item, idx) => {
                const parts = item.split(":");
                return (
                  <li key={idx} className="flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 mr-3 shrink-0" />
                    <span>
                      <strong>{parts[0]}:</strong>{parts.slice(1).join(":")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </article>

        {/* Sidebar panels */}
        <aside className="md:col-span-4 space-y-6 md:sticky md:top-28">
          
          {/* Download card */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl space-y-4 shadow-sm text-center">
            <FileText className="w-8 h-8 text-brand-orange mx-auto opacity-75" />
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-800 dark:text-slate-250">Printable Handbook</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Carry a physical copy of this safety guide in your vehicle or home.</p>
            </div>
            
            <div
              className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 cursor-not-allowed"
            >
              <span>PDF Coming Soon</span>
            </div>
          </div>

          {/* Quick Warning block */}
          <div className="p-6 bg-red-50/20 dark:bg-red-950/10 border border-red-200/10 rounded-2xl text-[11px] space-y-2 text-slate-600 dark:text-slate-400">
            <h5 className="font-bold text-red-700 dark:text-red-400 flex items-center">
              <ShieldAlert className="w-3.5 h-3.5 mr-1 shrink-0" /> Important Notice
            </h5>
            <p className="leading-relaxed">
              In emergencies, always call national helplines immediately. Active bystander action should be performed to sustain life until medical paramedics arrive.
            </p>
          </div>
        </aside>

      </section>

    </main>
  );
}
