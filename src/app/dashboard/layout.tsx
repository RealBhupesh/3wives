import type { Metadata } from "next";
import { Shell } from "@/components/app/shell";

export const metadata: Metadata = {
  title: { default: "Today | 3Wives", template: "%s | 3Wives" },
  description: "The 3Wives demo. Everything in it is sample data, saved only in your browser.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
