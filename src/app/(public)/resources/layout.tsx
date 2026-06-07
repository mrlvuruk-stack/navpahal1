import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety Resources",
  description: "Access free safety guidelines, bystander responder guides, Good Samaritan law manuals, and emergency phone listings.",
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
