export const runtime = 'edge';
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Share2, Calendar, Clock, Award, Shield } from "lucide-react";
import { db } from "@/lib/db";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const dbPost = await db.getBlogPostBySlug(slug);
  
  if (!dbPost) {
    notFound();
  }

  const paragraphs = dbPost.content.split(/\n\s*\n+/).filter(Boolean);
  const wordsCount = dbPost.content ? dbPost.content.split(/\s+/).length : 200;
  const readMin = Math.max(1, Math.round(wordsCount / 200));
  const dateStr = new Date(dbPost.publishedAt || dbPost.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  let authorBio = dbPost.authorBio || "Contributor at NavPahal.";
  if (!dbPost.authorBio) {
    if (dbPost.authorName === "Pradeep Joshi") {
      authorBio = "Founder & Director, NavPahal. Former ambulance dispatch planner.";
    } else if (dbPost.authorName === "Nidhi Saxena") {
      authorBio = "Program Coordinator at NavPahal, focusing on RWA neighborhood audits.";
    } else if (dbPost.authorName === "Dr. Vikram Sen") {
      authorBio = "Senior Consultant, Trauma & Emergency Surgery at Delhi Trauma Center.";
    }
  }

  const post = {
    title: dbPost.title,
    category: dbPost.category || "Editorials",
    readTime: `${readMin} min read`,
    date: dateStr,
    author: dbPost.authorName || "Pradeep Joshi",
    authorBio: authorBio,
    excerpt: dbPost.excerpt || "",
    paragraphs: paragraphs,
    bannerImage: dbPost.featuredImage || "/images/logo.png"
  };

  if (!post) {
    notFound();
  }

  return (
    <main className="bg-warm-off-white dark:bg-slate-950 min-h-screen font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24 pb-20">
      
      {/* Blog Hero */}
      <section className="py-16 px-6 bg-white dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Articles</span>
          </Link>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span className="text-brand-blue dark:text-brand-orange">{post.category}</span>
              <span>&bull;</span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight leading-tight text-brand-dark dark:text-white">
              {post.title}
            </h1>
            
            <div className="flex items-center space-x-4 pt-4">
              <div className="w-10 h-10 rounded-full bg-brand-blue/5 dark:bg-slate-900 border dark:border-slate-800 flex items-center justify-center font-bold text-sm text-brand-blue shrink-0">
                {post.author[0]}
              </div>
              <div>
                <strong className="block text-sm text-slate-800 dark:text-slate-200">{post.author}</strong>
                <span className="text-xs text-slate-450 dark:text-slate-400">{post.date}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Body */}
      <section className="py-16 px-6 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Main Text Content */}
        <article className="md:col-span-8 space-y-8 text-slate-650 dark:text-slate-350 text-sm md:text-base leading-relaxed">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-100 italic leading-relaxed">
            "{post.excerpt}"
          </p>

          <div className="space-y-6">
            {post.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </article>

        {/* Sidebar panels */}
        <aside className="md:col-span-4 space-y-6 md:sticky md:top-28">
          {/* Author Bio Card */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl space-y-3 shadow-sm">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">Contributor</h4>
            <strong className="block text-sm text-brand-dark dark:text-white">{post.author}</strong>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{post.authorBio}</p>
          </div>

          {/* Call to action card */}
          <div className="p-6 bg-brand-blue/5 dark:bg-slate-900 border border-brand-blue/10 dark:border-slate-800 rounded-3xl space-y-4">
            <h5 className="font-bold text-brand-blue dark:text-brand-orange flex items-center text-xs uppercase tracking-wider">
              <Award className="w-4 h-4 mr-1.5 shrink-0" /> Safety Outreach
            </h5>
            <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">
              We need writers, doctors, and road safety specialists to share perspectives. Want to write for the NavPahal Journal?
            </p>
            <Link
              href="/contact?type=media"
              className="block text-center py-2.5 bg-brand-blue dark:bg-brand-orange hover:bg-brand-blue/95 text-white font-semibold rounded-xl text-xs transition-all"
            >
              Contact Editorial Cell
            </Link>
          </div>
        </aside>

      </section>

    </main>
  );
}
