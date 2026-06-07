import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Explore NavPahal's performance statistics, citizen reach dashboard, volunteers engaged, and communities trained in live saving responder protocols.",
};

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
