"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldAlert, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubscribed(true);
        setEmail("");
      } else {
        setError(data.error || "Failed to subscribe. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-brand-dark text-slate-300 pt-20 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
        
        {/* Brand Information Column */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="flex items-center group py-1">
            <Image 
              src="/images/logo.png" 
              alt="NavPahal Logo" 
              width={200}
              height={96}
              className="h-20 md:h-24 w-auto rounded-2xl object-contain bg-white p-2"
            />
          </Link>
          
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Empowering ordinary citizens with the life-saving knowledge and practical emergency response skills needed before professional medical or rescue services arrive.
          </p>

          <div className="space-y-3 pt-2 text-sm">
            <div className="flex items-center space-x-3 text-slate-400">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              <span>Indore, Madhya Pradesh, India</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <Phone className="w-4 h-4 text-brand-orange shrink-0" />
              <a href="tel:+916263182822" className="hover:text-white transition-colors">
                +91 62631 82822
              </a>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <Mail className="w-4 h-4 text-brand-orange shrink-0" />
              <a href="mailto:navpahal.in@gmail.com" className="hover:text-white transition-colors">
                navpahal.in@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-heading font-semibold text-white tracking-wider text-sm uppercase">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-white hover:underline transition-all inline-flex items-center">
                About Us <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-0 hover:opacity-100 transition-opacity" />
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-white hover:underline transition-all">
                Awareness Programs
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-white hover:underline transition-all">
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link href="/resources" className="hover:text-white hover:underline transition-all">
                Safety Resources
              </Link>
            </li>
            <li>
              <Link href="/impact" className="hover:text-white hover:underline transition-all">
                Impact Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* Support & Action Column */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-heading font-semibold text-white tracking-wider text-sm uppercase">
            Get Involved
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/volunteer" className="hover:text-white hover:underline transition-all">
                Become a Volunteer
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-white hover:underline transition-all">
                Community Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white hover:underline transition-all">
                Contact & Support
              </Link>
            </li>
            <li>
              <Link href="/contact?type=partnership" className="hover:text-white hover:underline transition-all">
                Request a Workshop
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="font-heading font-semibold text-white tracking-wider text-sm uppercase">
            Join the Safety Network
          </h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Subscribe to our weekly safety tips, emergency guides, and upcoming campaign alerts in your region.
          </p>

          <form onSubmit={handleSubscribe} className="pt-2">
            {subscribed ? (
              <div className="bg-brand-green/10 border border-brand-green/20 text-brand-green p-3.5 rounded-xl text-xs font-semibold">
                Thank you for subscribing! Keep an eye on your inbox.
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:border-brand-blue flex-grow"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold px-4 rounded-xl text-sm transition-all hover:shadow-lg active:scale-95 disabled:opacity-50"
                  >
                    {loading ? "..." : "Join"}
                  </button>
                </div>
                {error && (
                  <p className="text-red-500 text-xs mt-1" role="alert">
                    {error}
                  </p>
                )}
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Emergency Disclaimer & Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-xs text-slate-500 space-y-6">
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 leading-relaxed">
          <strong className="text-slate-400 block mb-1">EMERGENCY AWARENESS DISCLAIMER:</strong>
          NavPahal is an educational public awareness initiative. All content, guides, tutorials, and training materials published on this website are intended solely for information and preparedness purposes. They do not constitute formal medical advice, diagnosis, treatment, or professional rescue instructions. In the event of a medical or safety emergency, please contact national emergency services immediately (Ambulance: 102, Police: 112/100, Fire: 101).
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400">
          <p>&copy; {new Date().getFullYear()} NavPahal Foundation. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
