import type { Metadata } from "next";
import { MemoryScreen } from "@/components/app/screens/memory";

export const metadata: Metadata = { title: "Memory" };

export default function Page() {
  return <MemoryScreen />;
}
