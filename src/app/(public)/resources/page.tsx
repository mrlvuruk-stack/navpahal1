"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FileText, Download, Search, HeartPulse, Shield, Home, Eye, CheckCircle
} from "lucide-react";

const downloadableResources = [
  {
    id: "res-1",
    title: "Bystander CPR Quick Reference Card",
    category: "First Aid",
    fileSize: "1.2 MB",
    downloads: 3410,
    desc: "Compact pocket-sized card detailing compressions, breathing ratios, and hand placements for adult and pediatric emergency resuscitation."
  },
  {
    id: "res-2",
    title: "Good Samaritan Law & Crash Triage Guide",
    category: "Road Safety",
    fileSize: "2.4 MB",
    downloads: 1890,
    desc: "Understand your legal rights when helping traffic accident casualties in India, alongside basic secure scene protocols."
  },
  {
    id: "res-3",
    title: "Household Fire & LPG Safety Checklist",
    category: "Home Safety",
    fileSize: "980 KB",
    downloads: 2540,
    desc: "Practical audit sheet for home safety, checking fire exits, electrical loads, gas regulators, and domestic preparedness."
  },
  {
    id: "res-4",
    title: "Emergency Contacts Directory (Delhi-NCR)",
    category: "Emergency Contacts",
    fileSize: "750 KB",
    downloads: 4120,
    desc: "Consolidated directory containing emergency numbers, major public trauma centers, and district-level fire and ambulance channels."
  }
];

const articles = [
  {
    title: "Demystifying the Good Samaritan Law in India",
    slug: "demystifying-the-good-samaritan-law-in-india",
    excerpt: "Many bystanders stay back during traffic crashes due to fear of police hassle or legal liabilities. Here is how the Good Samaritan Law completely protects you.",
    date: "May 24, 2026",
    category: "Legal Safety",
    readTime: "5 min read"
  },
  {
    title: "Golden Hour CPR: Why bystander compressions matter",
    slug: "golden-hour-cpr-why-bystander-compressions-matter",
    excerpt: "Learn how active bystander chest compressions deliver blood to the brain and sustain life during the crucial ten minutes before a medical ambulance arrives.",
    date: "June 02, 2026",
    category: "First Aid Tips",
    readTime: "7 min read"
  },
  {
    title: "LPG Gas Leaks: Immediate home responder checklist",
    slug: "lpg-gas-leaks-immediate-home-responder-checklist",
    excerpt: "What should you do immediately if you detect the distinct smell of an LPG gas leak? Learn the correct steps to protect your kitchen and family.",
    date: "May 15, 2026",
    category: "Home Safety",
    readTime: "4 min read"
  }
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const [comingSoonId, setComingSoonId] = useState<string | null>(null);

  const handleDownload = (id: string) => {
    setComingSoonId(id);
    setTimeout(() => {
      setComingSoonId(null);
    }, 3000);
  };

  const categories = ["All", "First Aid", "Road Safety", "Home Safety", "Emergency Contacts"];

  const filteredResources = downloadableResources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          res.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || res.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Learning Library
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Safety toolkits & awareness guides.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Free downloadable safety handbooks, first aid reference sheets, household fire audits, and educational articles to keep you and your community prepared.
          </p>
        </div>
      </section>

      {/* Main content grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Downloads Library */}
        <section className="lg:col-span-8 space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <h2 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100 mr-auto">
              Downloadable Guides
            </h2>
            
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search safety files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-orange dark:border-brand-orange"
                    : "bg-white border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Resources List */}
          <div className="space-y-6">
            {filteredResources.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/85 rounded-3xl text-slate-500 dark:text-slate-400 text-sm">
                No guides matching search criteria found. Try another query.
              </div>
            ) : (
              filteredResources.map((res) => (
                <div key={res.id} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-955 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded border dark:border-slate-800">
                        {res.category}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{res.fileSize}</span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100">
                      {res.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-w-xl">
                      {res.desc}
                    </p>
                  </div>

                   <div className="flex items-center justify-end w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800 shrink-0 gap-4">
                    <button
                      onClick={() => handleDownload(res.id)}
                      disabled={comingSoonId === res.id}
                      className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                        comingSoonId === res.id
                          ? "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                          : "bg-brand-orange hover:bg-brand-orange/95 text-white"
                      }`}
                    >
                      {comingSoonId === res.id ? (
                        <span>Coming Soon</span>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Right Side: Educational Articles */}
        <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-28 h-fit">
          <h2 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-100 pb-2 border-b border-slate-200 dark:border-slate-800">
            Educational Articles
          </h2>

          <div className="space-y-6">
            {articles.map((art, i) => (
              <div key={i} className="space-y-2 group">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">
                  <span>{art.category}</span>
                  <span>{art.readTime}</span>
                </div>
                
                <h4 className="font-heading font-bold text-base text-brand-dark dark:text-slate-200 group-hover:text-brand-blue dark:group-hover:text-brand-orange transition-colors leading-tight">
                  <Link href={`/resources/${art.slug}`}>{art.title}</Link>
                </h4>
                
                <p className="text-slate-500 dark:text-slate-450 text-xs leading-relaxed line-clamp-2">
                  {art.excerpt}
                </p>
                
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block">{art.date}</span>
              </div>
            ))}
          </div>

          {/* Quick Warning block */}
          <div className="p-6 bg-brand-blue/5 dark:bg-slate-900 border border-brand-blue/10 dark:border-slate-800 rounded-2xl text-xs space-y-2">
            <h5 className="font-bold text-brand-blue dark:text-brand-orange flex items-center">
              <Shield className="w-4 h-4 mr-1.5 shrink-0" /> Safety Note
            </h5>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              These guidelines are for reference only and do not replace physical first responder qualifications. We highly recommend attending a live workshop in your sector for hands-on practice.
            </p>
          </div>
        </aside>

      </div>

    </main>
  );
}
