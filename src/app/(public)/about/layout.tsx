import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about NavPahal's mission, vision, core values, and our commitment to emergency response and first-aid education.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
