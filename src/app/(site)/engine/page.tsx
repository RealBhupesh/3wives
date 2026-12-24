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
      <section className="frame pt-36 md:pt-[148px]">
        <div className="flex flex-col items-center text-center">
          <h1 className="display max-w-[15ch]">Follow one message to your draft</h1>
          <p className="lede mt-6 max-w-[440px]">
            Eight steps, always in the same order. Pick a person, write something she might say, and watch.
          </p>
        </div>
        <div className="mt-14 md:mt-20">
          <StepByStep />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
