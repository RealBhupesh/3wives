"use client";

import { useState } from "react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, HerMessages, WorkLog, YourMessages } from "@/components/app/thread-parts";
import { Avatar } from "@/components/app/ui";
import type { WifeId } from "@/lib/types";
import { Pane, Still } from "./section";

const noop = () => {};

export function DraftStill({ person, name, text }: { person: WifeId; name: string; text: string }) {
  return (
    <Still label={`Draft for ${name}: ${text}`} className="relative w-full">
      <Pane title={<><Avatar person={person} size={18} /> {name}</>} aside="Draft">
        <div className="p-3">
          <YourMessages texts={["Tell her I'm 20 minutes late"]} />
          <div className="mt-3">
            <DraftCard name={name} text={text} onApprove={noop} onRewrite={noop} />
          </div>
        </div>
      </Pane>
    </Still>
  );
}

const HELD = "Saturday's no good, but Sunday is all yours. I'll book somewhere with candles, like Le Fantôme.";
const CLEAN = "Saturday's no good, but Sunday is all yours. I'll book somewhere with candles. Actual candles.";

/** The real draft card, holding a real mistake. The button fixes it. */
export function LeakDemo() {
  const [step, setStep] = useState<"held" | "clean" | "approved">("held");
  return (
    <div className="absolute -right-16 left-4 top-10 sm:-right-10 sm:left-12 sm:top-14">
      <Pane title={<><Avatar person="olivia" size={18} /> Olivia Chen-Reyes</>} className="h-[460px]">
        <div className="space-y-4 p-4 pr-20 sm:pr-16">
          <HerMessages person="olivia" name="Olivia" time="6:02 PM" texts={["so saturday? or are you being mysterious again"]} />
          {step === "approved" ? (
            <div>
              <YourMessages texts={[CLEAN]} />
              <p className="mt-2 text-right text-[12px] text-faint">
                Approved.{" "}
                <button type="button" onClick={() => setStep("held")} className="text-ink underline underline-offset-2">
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
    </div>
  );
}

export function SourcesStill() {
  return (
    <Still label="A draft for Isabella, with the two messages and one memory it was written from." className="absolute -left-10 right-6 top-10 sm:-left-6 sm:right-12 sm:top-14">
      <Pane title={<span className="flex items-center gap-2 pl-8 sm:pl-5"><Avatar person="isabella" size={18} /> Isabella Duarte</span>} className="h-[420px]">
        <div className="p-4 pl-12 sm:pl-9">
          <AgentTurn time="4:17 PM">
            <WorkLog
              defaultOpen
              label="How I got here"
              steps={[
                <>She said: “Thursday, 9pm. Do not be late.”</>,
                <>She said: “You mean 9:10, smiling, with a story.”</>,
                <>Used a memory: <span className="text-ink">Being late</span></>,
                <>Checked the draft for anything from Sophia or Olivia</>,
              ]}
            />
            <DraftCard name="Isabella" text="It does. I'll be at the table at 8:50, and there won't be a story." onApprove={noop} onRewrite={noop} onEdit={noop} />
          </AgentTurn>
        </div>
      </Pane>
    </Still>
  );
}
