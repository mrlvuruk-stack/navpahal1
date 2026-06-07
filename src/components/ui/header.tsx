"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Events", href: "/events" },
  { name: "Resources", href: "/resources" },
  { name: "Blog", href: "/blog" },
  { name: "Impact", href: "/impact" },
  { name: "Volunteer", href: "/volunteer" },
  { name: "Gallery", href: "/gallery" },
  { name: "Partner", href: "/partner-with-us" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-glass border-b border-brand-blue/10 dark:border-slate-800/80 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group py-1">
          <Image 
            src="/images/logo.png" 
            alt="NavPahal Logo" 
            width={160}
            height={80}
            priority
            className="h-16 md:h-20 w-auto rounded-xl object-contain bg-white dark:bg-slate-100 p-1 group-hover:scale-[1.02] transition-transform duration-200"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors font-sans ${
                  isActive
                    ? "text-brand-blue dark:text-brand-orange font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-orange hover:bg-slate-100/50 dark:hover:bg-slate-800/40"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-blue dark:bg-brand-orange rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Theme Switcher */}
        <div className="hidden lg:flex items-center space-x-4">
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-orange transition-colors cursor-pointer"
              aria-label="Toggle theme color"
            >
              {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}

          <Link
            href="/volunteer"
            className="px-5 py-2.5 bg-brand-orange text-white text-sm font-semibold rounded-xl hover:bg-brand-orange/95 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all font-sans"
          >
            Join as Volunteer
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center space-x-3 lg:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              aria-label="Toggle theme color"
            >
              {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-brand-blue transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-warm-off-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 shadow-xl lg:hidden flex flex-col p-6 space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-brand-blue/5 dark:bg-slate-900 text-brand-blue dark:text-brand-orange"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-brand-blue"
                    }`}
                  >
                    {link.name}
                    {isActive && <div className="w-1.5 h-1.5 bg-brand-blue dark:bg-brand-orange rounded-full" />}
                  </Link>
                );
              })}
            </div>
            <div className="pt-4 border-t border-slate-200/60 dark:border-slate-850 flex flex-col space-y-3">
              <Link
                href="/volunteer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange/95 hover:shadow-md transition-all"
              >
                Join as Volunteer
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
