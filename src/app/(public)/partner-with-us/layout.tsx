import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Collaborate with NavPahal to scale emergency responder workshops, sponsor first-aid kits, and drive safety awareness across schools, colleges, and organizations.",
};

export default function PartnerWithUsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
