import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://navpahal.org"),
  title: {
    default: "NavPahal | Every Citizen Can Save a Life | Indore NGO",
    template: "%s | NavPahal"
  },
  description: "NavPahal is a social impact organization in Indore, Madhya Pradesh, empowering communities with emergency preparedness, first aid awareness, bystander CPR training, and road safety education.",
  keywords: [
    "NavPahal", 
    "NavPahal Indore", 
    "first aid NGO Indore", 
    "CPR training Indore", 
    "road safety Madhya Pradesh", 
    "emergency response India", 
    "every citizen can save a life", 
    "Good Samaritan Law India", 
    "bystander training Indore", 
    "social impact NGO Indore", 
    "volunteer training", 
    "first aid awareness", 
    "preparedness campaigns", 
    "golden hour responder"
  ],
  authors: [{ name: "NavPahal Foundation" }],
  openGraph: {
    title: "NavPahal | Every Citizen Can Save a Life | Indore NGO",
    description: "Empowering communities with emergency preparedness, first aid awareness, and road safety education.",
    url: "https://navpahal.org",
    siteName: "NavPahal Foundation",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
        alt: "NavPahal Logo",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NavPahal | Every Citizen Can Save a Life | Indore NGO",
    description: "Empowering communities with emergency preparedness, first aid awareness, and road safety education.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              "name": "NavPahal Foundation",
              "url": "https://navpahal.org",
              "logo": "https://navpahal.org/images/logo.png",
              "sameAs": [
                "https://facebook.com/navpahal",
                "https://instagram.com/navpahal",
                "https://twitter.com/navpahal",
                "https://linkedin.com/company/navpahal"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-98765-43210",
                "contactType": "Emergency Outreach",
                "areaServed": "IN",
                "availableLanguage": ["Hindi", "English"]
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Nalanda Campus, DAVV, Race Course Road",
                "addressLocality": "Indore",
                "addressRegion": "Madhya Pradesh",
                "postalCode": "452001",
                "addressCountry": "IN"
              },
              "description": "NavPahal is a social impact organization based in Indore, Madhya Pradesh, specializing in emergency first aid training, bystander CPR education, and road safety awareness to save lives during the golden hour."
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-warm-off-white text-brand-dark dark:bg-slate-950 dark:text-slate-100 antialiased transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
