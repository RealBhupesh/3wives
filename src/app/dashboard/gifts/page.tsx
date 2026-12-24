import type { Metadata } from "next";
import { GiftsScreen } from "@/components/app/screens/gifts";

export const metadata: Metadata = { title: "Gifts" };

export default function Page() {
  return <GiftsScreen />;
}
