import type { Metadata } from "next";
import { ReviewScreen } from "@/components/app/screens/review";

export const metadata: Metadata = { title: "Review" };

export default function Page() {
  return <ReviewScreen />;
}
