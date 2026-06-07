import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community Gallery",
  description: "Highlights from our emergency responder training programs, public awareness campaigns, school sessions, and safety workshops.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
