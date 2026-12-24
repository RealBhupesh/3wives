"use client";

import { ShieldCheck, ShieldOff } from "lucide-react";
import { useDemo } from "@/lib/store";
import { composerControl } from "./thread-parts";

const Bars = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 fill-current">
    {[0, 4.5, 9].map((x) => (
      <rect key={x} x={x} y={on ? 0 : 7} width="2.4" height={on ? 12 : 5} className={on ? "text-accent" : undefined} fill="currentColor" />
    ))}
  </svg>
);

/** The two settings that change what a draft does, within reach of where you ask for one. */
export function DraftControls() {
  const { state, updateSettings } = useDemo();
  const { autoDraft, leakCheck } = state.settings;
  const Shield = leakCheck ? ShieldCheck : ShieldOff;
  return (
    <>
      <button type="button" aria-pressed={leakCheck} title="Hold any draft that mentions another relationship" onClick={() => updateSettings({ leakCheck: !leakCheck })} className={composerControl(leakCheck)}>
        <Shield className="size-3.5" strokeWidth={1.75} />
        <span className="max-sm:sr-only">Privacy check</span>
      </button>
      <button type="button" aria-pressed={autoDraft} title="Write a draft whenever someone messages you" onClick={() => updateSettings({ autoDraft: !autoDraft })} className={composerControl()}>
        <Bars on={autoDraft} />
        <span className="max-sm:sr-only">{autoDraft ? "Auto-draft" : "Drafts when asked"}</span>
      </button>
    </>
  );
}
