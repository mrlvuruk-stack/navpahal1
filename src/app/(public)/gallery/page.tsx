"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Users, Shield, School, Building, Calendar, X, Maximize2, Compass, Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  color?: string;
  image: string;
  createdAt: string;
}

const categoryIcons: Record<string, any> = {
  "Workshops": Shield,
  "Schools": School,
  "Colleges": Users,
  "Community": Building,
  "Campaigns": Compass,
  "Default": Shield
};

const categoryColors: Record<string, string> = {
  "Workshops": "from-brand-blue/30 to-brand-blue/10 dark:from-slate-950 dark:to-slate-900",
  "Schools": "from-brand-orange/30 to-brand-orange/10 dark:from-slate-950 dark:to-slate-900",
  "Campaigns": "from-brand-green/30 to-brand-green/10 dark:from-slate-950 dark:to-slate-900",
  "Colleges": "from-purple-500/20 to-purple-500/5 dark:from-slate-950 dark:to-slate-900",
  "Community": "from-slate-500/20 to-slate-500/5 dark:from-slate-950 dark:to-slate-900",
};

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ["All", "Workshops", "Schools", "Colleges", "Community", "Campaigns"];

  useEffect(() => {
    async function fetchGallery() {
      try {
        const res = await fetch("/api/gallery");
        const json = await res.json();
        if (json.success) {
          setItems(json.data);
        } else {
          setError(json.error || "Failed to load gallery");
        }
      } catch (err) {
        setError("Network error. Failed to load gallery.");
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  const filteredItems = items.filter(item => {
    return selectedCategory === "All" || item.category === selectedCategory;
  });

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      
      {/* Page Hero */}
      <section className="py-20 px-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Public Outreach
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            Impact in snapshots.
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-lg leading-relaxed max-w-2xl mx-auto">
            Browse candid photographs from our local community drills, school campaigns, college seminars, and CPR first aid training workshops.
          </p>
        </div>
      </section>

      {/* Gallery Filter & Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                selectedCategory === cat
                  ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-orange dark:border-brand-orange"
                  : "bg-white border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loader State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-10 h-10 text-brand-blue dark:text-brand-orange animate-spin" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading gallery snapshots...</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-red-650 dark:text-red-400 p-6 rounded-2xl text-center max-w-md mx-auto">
            <p className="font-semibold">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-3 text-xs bg-red-600 hover:bg-red-750 text-white font-semibold px-4 py-2 rounded-xl"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900/40 max-w-md mx-auto p-8 space-y-3">
            <Users className="w-12 h-12 text-slate-350 dark:text-slate-650 mx-auto" />
            <h3 className="font-heading font-bold text-lg">No photos found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              There are no photos uploaded yet in the "{selectedCategory}" category.
            </p>
          </div>
        )}

        {/* Masonry grid layout */}
        {!loading && !error && filteredItems.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => {
              const Icon = categoryIcons[item.category] || Shield;
              const itemColor = item.color || categoryColors[item.category] || "from-slate-500/20 to-slate-500/5 dark:from-slate-950 dark:to-slate-900";
              return (
                <motion.div
                  key={item.id}
                  layout
                  onClick={() => setSelectedImage(item)}
                  className="masonry-item bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer relative break-inside-avoid"
                >
                  <div className={`w-full aspect-[4/3] bg-gradient-to-tr ${itemColor} flex flex-col items-center justify-center p-8 relative overflow-hidden`}>
                    {item.image ? (
                      <Image 
                        src={item.image} 
                        alt={item.title} 
                        width={500}
                        height={375}
                        unoptimized={item.image.startsWith("data:")}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80" 
                      />
                    ) : (
                      <Icon className="w-12 h-12 text-brand-blue/30 dark:text-brand-orange/40 group-hover:scale-110 transition-transform duration-200" />
                    )}
                    
                    <div className="absolute top-4 right-4 p-2 bg-white/20 dark:bg-slate-900/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4 text-brand-dark dark:text-slate-100" />
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-brand-dark dark:text-slate-100 group-hover:text-brand-blue dark:group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-slate-900/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl border border-slate-200 dark:border-slate-850 shadow-2xl overflow-hidden relative z-10"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-slate-800 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-200 transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`w-full aspect-[16/9] bg-gradient-to-tr ${selectedImage.color || categoryColors[selectedImage.category] || "from-slate-500/20 to-slate-500/5 dark:from-slate-950 dark:to-slate-900"} flex items-center justify-center p-8`}>
                {selectedImage.image ? (
                  <Image 
                    src={selectedImage.image} 
                    alt={selectedImage.title} 
                    width={800}
                    height={450}
                    unoptimized={selectedImage.image.startsWith("data:")}
                    className="max-h-full max-w-full object-contain p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/85" 
                  />
                ) : (
                  <Shield className="w-20 h-20 text-brand-blue/30 dark:text-brand-orange/40" />
                )}
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400 px-2.5 py-0.5 rounded-full border dark:border-slate-855">
                    {selectedImage.category}
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-550 font-semibold">Verified Media Item</span>
                </div>
                
                <h3 className="font-heading font-bold text-2xl text-brand-dark dark:text-slate-100">
                  {selectedImage.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                  {selectedImage.desc}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
}
