"use client";

import { useState } from "react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, HerMessages, YourMessages } from "@/components/app/thread-parts";
import { Avatar } from "@/components/app/ui";
import { Pane } from "./section";

const HELD = "Saturday's no good, but Sunday is all yours. I'll book somewhere with candles, like Le Fantôme.";
const CLEAN = "Saturday's no good, but Sunday is all yours. I'll book somewhere with candles. Actual candles.";

/** The real draft card, holding a real mistake. The button fixes it. */
export function LeakDemo() {
  const [step, setStep] = useState<"held" | "clean" | "approved">("held");
  return (
    <Pane title={<><Avatar person="olivia" size={18} /> Olivia Chen-Reyes</>} className="min-h-[372px]">
      <div className="space-y-5 p-4">
        <HerMessages person="olivia" name="Olivia" time="6:02 PM" texts={["so saturday? or are you being mysterious again"]} />
        {step === "approved" ? (
          <div>
            <YourMessages time="now" texts={[CLEAN]} />
            <p className="mt-2 pl-9 text-faint">
              Approved.{" "}
              <button type="button" onClick={() => setStep("held")} className="text-ink underline underline-offset-[3px]">
                Start again
              </button>
            </p>
          </div>
        ) : (
          <AgentTurn time="6:03 PM">
            <DraftCard
              name="Olivia"
              text={step === "held" ? HELD : CLEAN}
              leak={step === "held" ? { term: "Le Fantôme", ownerId: "sophia", owner: "Sophia" } : null}
              onApprove={() => setStep("approved")}
              onRewrite={() => setStep(step === "held" ? "clean" : "held")}
            />
          </AgentTurn>
        )}
      </div>
    </Pane>
  );
}
