import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Volunteer",
  description: "Join our active community of emergency response volunteers, first-aid instructors, and safety advocates. Save lives together.",
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
