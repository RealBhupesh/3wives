import type { Metadata } from "next";
import { ThreadScreen } from "@/components/app/screens/thread";

export const metadata: Metadata = { title: "Conversation" };

export default function Page() {
  return <ThreadScreen />;
}
