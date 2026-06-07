import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with NavPahal for general queries, partnership opportunities, media requests, or to invite us to conduct awareness workshops at your school, college, or community.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
