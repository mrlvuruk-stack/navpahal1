import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submission Success",
  description: "Thank you for reaching out to the NavPahal team. We appreciate your support and will get back to you shortly.",
};

export default function SuccessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
