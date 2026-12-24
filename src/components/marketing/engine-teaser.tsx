"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLink, SectionHeading } from "./section";
import { cn } from "@/lib/utils";

const STAGES = [
  { name: "Incoming message", detail: "The event is received and time-stamped." },
  { name: "Identity resolver", detail: "It is matched to exactly one relationship." },
  { name: "Context router", detail: "Only that relationship's namespace is opened." },
  { name: "Memory retrieval", detail: "Relevant memories are pulled as references." },
  { name: "Emotional state", detail: "Tone is read before anything is written." },
  { name: "Response generation", detail: "A reply is drafted in your own voice." },
  { name: "Safety check", detail: "The draft is scanned for cross-context details." },
  { name: "Your approval", detail: "You review it. Nothing sends on its own." },
];

export function EngineTeaser() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setActive((value) => (value + 1) % STAGES.length), 1600);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading
        title="Inside the 300 milliseconds between message and response."
        description="Eight deterministic stages. Every message is routed, grounded, scored for emotional context, and checked for cross-context leakage before it reaches a preview."
        action={<ArrowLink href="/engine">Open the interactive engine</ArrowLink>}
      />

      <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {STAGES.map((stage, index) => {
          return (
            <li key={stage.name}>
              <div className="h-0.5 overflow-hidden bg-line-strong">
                <div
                  className={cn(
                    "h-full origin-left bg-accent transition-transform duration-500 ease-out motion-reduce:scale-x-100",
                    index <= active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </div>
              <p className="mt-4 text-[16px] font-medium">
                <span className="mr-2 tabular-nums text-faint">{index + 1}</span>
                {stage.name}
              </p>
              <p className="mt-1 max-w-[240px] text-[15px] leading-snug text-muted">{stage.detail}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
