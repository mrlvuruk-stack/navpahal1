import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awareness Programs",
  description: "Empowering communities through school safety drills, youth forums, community responder campaigns, and certified training sessions.",
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
