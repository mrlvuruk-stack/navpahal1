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
    default: "NavPahal | Every Citizen Can Save a Life",
    template: "%s | NavPahal"
  },
  description: "Empowering communities with emergency preparedness, first aid awareness, and road safety education before professional help arrives.",
  keywords: ["NavPahal", "emergency response", "first aid", "road safety", "volunteer", "CPR training", "preparedness", "NGO"],
  authors: [{ name: "NavPahal Foundation" }],
  openGraph: {
    title: "NavPahal | Every Citizen Can Save a Life",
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
    title: "NavPahal | Every Citizen Can Save a Life",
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
