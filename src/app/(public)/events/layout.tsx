import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming Events",
  description: "Register for hands-on first aid workshops, CPR training sessions, road safety seminars, and emergency response campaigns near you.",
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
