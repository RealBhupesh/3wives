import type { Metadata } from "next";
import { EngineConsole } from "@/components/engine/engine-console";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "How it works",
  description: "Follow one message through the eight steps between arriving and becoming a draft you can approve.",
};

export default function EnginePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="frame pb-16 pt-32 md:pb-24 md:pt-40">
          <h1 className="display max-w-[560px]">Follow one message from her phone to your draft</h1>
          <p className="lede mt-4 max-w-[460px]">
            Eight steps, always in the same order. Pick a person, write what she said, and run it.
          </p>
          <div className="mt-14 font-sans md:mt-16">
            <EngineConsole />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
