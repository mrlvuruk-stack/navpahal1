"use client";

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="bg-warm-off-white dark:bg-slate-950 pb-24 font-sans text-brand-dark dark:text-slate-100 transition-colors duration-300 pt-24">
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back Home</span>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="w-12 h-12 bg-brand-orange/10 text-brand-orange flex items-center justify-center rounded-2xl">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-xs md:text-sm">
            Last Updated: June 6, 2026
          </p>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-655 dark:text-slate-350 text-sm md:text-base leading-relaxed">
          <p>
            At NavPahal Foundation, accessible from <a href="https://navpahal.org" className="text-brand-blue hover:underline">https://navpahal.org</a>, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by NavPahal and how we use it.
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            1. Information We Collect
          </h2>
          <p>
            We collect personal information that you voluntarily provide to us when you register for an event, submit a volunteer application, fill out a partnership request, subscribe to our newsletter, or contact us. This information may include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name and contact data (email address, phone number, organization, city).</li>
            <li>Demographic details (age, occupation, availability) for volunteer applications.</li>
            <li>Information you provide in custom messages or inquiries.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            2. How We Use Your Information
          </h2>
          <p>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website.</li>
            <li>Improve, personalize, and expand our educational awareness programs.</li>
            <li>Understand and analyze how you use our website and resources.</li>
            <li>Process your volunteer applications, registrations, and partnership requests.</li>
            <li>Communicate with you, including for customer service, updates, and newsletter distributions.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            3. Cookies and Web Beacons
          </h2>
          <p>
            Like any other website, NavPahal uses &apos;cookies&apos;. These cookies are used to store information including visitors&apos; preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and/or other information.
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            4. Data Security
          </h2>
          <p>
            We use appropriate administrative, technical, and physical security measures to protect your personal information. Your personal data is stored securely in our database and is only accessible by authorized administrators who have verified console access.
          </p>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            5. Your Data Protection Rights
          </h2>
          <p>
            We want to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
            <li><strong>The right to erasure</strong> – You have the right to request that we erase your personal data, under certain conditions.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark dark:text-white pt-4">
            6. Contact Us
          </h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at <a href="mailto:navpahal.in@gmail.com" className="text-brand-blue hover:underline">navpahal.in@gmail.com</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
