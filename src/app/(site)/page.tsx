import { Capabilities } from "@/components/marketing/capabilities";
import { FinalCta } from "@/components/marketing/final-cta";
import { Hero } from "@/components/marketing/hero";
import { PricingPreview } from "@/components/marketing/pricing-preview";
import { Process } from "@/components/marketing/process";
import { SecuritySection } from "@/components/marketing/security-section";
import { Voices } from "@/components/marketing/voices";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Voices />
      <Capabilities />
      <Process />
      <SecuritySection />
      <PricingPreview />
      <FinalCta />
    </>
  );
}
