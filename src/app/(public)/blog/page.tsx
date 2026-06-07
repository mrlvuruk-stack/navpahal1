"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const blogCategories = ["All", "Editorials", "Community Stories", "Research", "First Aid Guides"];

const fallbackBlogPosts = [
  {
    title: "Empowering Citizen Responders: A new model for public safety",
    slug: "empowering-citizen-responders",
    category: "Editorials",
    excerpt: "Why relying solely on ambulances is not enough. How decentralized bystander networks are changing the emergency response game in urban India.",
    author: "Pradeep Joshi, Founder, NavPahal",
    date: "June 04, 2026",
    readTime: "6 min read",
    isFeatured: true,
    bannerImage: "/images/logo.png"
  },
  {
    title: "Saving Lives in Noida Sector 15: An RWA safety success story",
    slug: "saving-lives-in-noida-sector-15",
    category: "Community Stories",
    excerpt: "How a resident deployed CPR training basics learned in our workshop to save a neighbor experiencing sudden cardiac arrest.",
    author: "Nidhi Saxena, Coordinator",
    date: "May 28, 2026",
    readTime: "4 min read",
    isFeatured: false,
    bannerImage: "/images/logo.png"
  },
  {
    title: "The Golden Hour: Clinical significance of early trauma care",
    slug: "the-golden-hour-clinical-significance",
    category: "Research",
    excerpt: "Analyzing the impact of bystanders. Statistics show how bleeding control and airway securement reduce accident fatality rates by 40%.",
    author: "Dr. Vikram Sen, Trauma Surgeon",
    date: "May 18, 2026",
    readTime: "8 min read",
    isFeatured: false,
    bannerImage: "/images/logo.png"
  },
  {
    title: "Equipping Your Car: What belongs in a roadside medical kit",
    slug: "equipping-your-car-roadside-medical-kit",
    category: "First Aid Guides",
    excerpt: "Standard bandages are not enough. Here are the 6 critical tools you must carry in your vehicle for emergency crash responder readiness.",
    author: "NavPahal Rescue Wing",
    date: "May 10, 2026",
    readTime: "5 min read",
    isFeatured: false,
    bannerImage: "/images/logo.png"
  }
];

export default function BlogList() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [blogPosts, setBlogPosts] = useState<any[]>(fallbackBlogPosts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("/api/blog");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          // Format posts from database to match UI format
          const formatted = json.data
            .filter((p: any) => p.status === "Published")
            .map((p: any, idx: number) => {
              const wordsCount = p.content ? p.content.split(/\s+/).length : 200;
              const readMin = Math.max(1, Math.round(wordsCount / 200));
              const dateStr = new Date(p.publishedAt || p.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });
              
              return {
                id: p.id,
                title: p.title,
                slug: p.slug,
                category: p.category || "Editorials",
                excerpt: p.excerpt || "",
                author: p.authorName || "Pradeep Joshi",
                date: dateStr,
                readTime: `${readMin} min read`,
                isFeatured: idx === 0, // Make the first dynamic post featured
                bannerImage: p.featuredImage || "/images/logo.png"
              };
            });
          setBlogPosts(formatted);
        }
      } catch (err) {
        console.error("Error loading blog posts from database:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredPosts.find((p) => p.isFeatured) || filteredPosts[0];
  const regularPosts = filteredPosts.filter((p) => p !== featuredPost);

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            NavPahal Journal
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Perspectives on public preparedness.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Insights on emergency medicine, trauma research, traffic safety policies, and inspiring responder stories from communities across India.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        
        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="flex flex-wrap gap-2 mr-auto">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-orange dark:border-brand-orange"
                    : "bg-white border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-305"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Featured Post (only when category is 'All' and search is empty) */}
        {selectedCategory === "All" && searchQuery === "" && featuredPost && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-sm transition-all grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-8 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800">
              <Image
                src={featuredPost.bannerImage}
                alt={featuredPost.title}
                width={600}
                height={400}
                className="max-h-56 object-contain rounded-2xl w-full"
              />
            </div>
            
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs font-bold text-brand-orange uppercase">
                  <span>{featuredPost.category}</span>
                  <span>&bull;</span>
                  <span>Featured Editorial</span>
                </div>
                
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-brand-dark dark:text-white leading-tight hover:text-brand-blue dark:hover:text-brand-orange transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h2>
                
                <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div>
                  <strong className="block text-slate-700 dark:text-slate-200">{featuredPost.author}</strong>
                  <span>{featuredPost.date} &bull; {featuredPost.readTime}</span>
                </div>
                
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="px-5 py-2.5 bg-brand-blue dark:bg-brand-orange hover:bg-brand-blue/95 text-white font-semibold rounded-xl flex items-center space-x-1.5 active:scale-95 transition-all text-xs"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Regular Posts Grid */}
        <section className="space-y-8">
          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl text-slate-500">
              No journal articles found matching search criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <div
                  key={post.slug}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-heading font-bold text-xl text-brand-dark dark:text-slate-100 leading-tight hover:text-brand-blue dark:hover:text-brand-orange transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-slate-650 dark:text-slate-350 text-xs leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <div>
                      <strong className="block text-slate-700 dark:text-slate-200 truncate max-w-[150px]">{post.author.split(",")[0]}</strong>
                      <span>{post.date}</span>
                    </div>
                    
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-brand-blue dark:text-brand-orange hover:underline font-bold flex items-center shrink-0"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>

    </main>
  );
}
