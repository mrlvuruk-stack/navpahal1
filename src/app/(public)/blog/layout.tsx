import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles & Updates",
  description: "Stay informed with emergency guidelines, bystander intervention stories, road safety tips, and medical response updates from the NavPahal blog.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
