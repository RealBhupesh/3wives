import type { Metadata } from "next";
import { FinalCta } from "@/components/marketing/final-cta";
import { StepByStep } from "@/components/marketing/step-by-step";

export const metadata: Metadata = {
  title: "How it works",
  description: "Follow one message through the eight steps between arriving and becoming a draft you can approve.",
};

export default function EnginePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="frame pt-32 md:pt-40">
          <h1 className="display max-w-[560px]">Follow one message from her phone to your draft</h1>
          <p className="lede mt-4 max-w-[460px]">
            Eight steps, always in the same order. Pick a person, write something she might say, and watch.
          </p>
          <div className="mt-14 md:mt-20">
            <StepByStep />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
