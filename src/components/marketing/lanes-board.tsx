"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

type LaneId = "sophia" | "olivia" | "isabella";

const LANES: {
  id: LaneId;
  name: string;
  color: string;
  ink: string;
  mood: string;
  exchanges: [string, string][];
}[] = [
  {
    id: "sophia",
    name: "Sophia",
    color: "#f26b1d",
    ink: "#a8450c",
    mood: "Warm",
    exchanges: [
      ["Are you still coming to Mom's on Sunday?", "Wouldn't miss it. I'll bring the lemon tart she likes."],
      ["I miss you today", "Miss you more. Leaving the office early, promise."],
      ["Did you remember what Friday is?", "Our anniversary. Table's booked at Lucca, 8:00."],
    ],
  },
  {
    id: "olivia",
    name: "Olivia",
    color: "#6e56f8",
    ink: "#4b35c4",
    mood: "Playful",
    exchanges: [
      ["You've been quiet this week…", "Sorry, crunch at work. Saturday is all yours."],
      ["Guess what I found at the market", "Not another plant. Okay fine, send a photo."],
      ["Do you even know my sister's name?", "Of course, it's Clara. How did her recital go?"],
    ],
  },
  {
    id: "isabella",
    name: "Isabella",
    color: "#0f9d8a",
    ink: "#0a665a",
    mood: "Intense",
    exchanges: [
      ["Who were you texting at dinner?", "My brother. The fantasy league draft again."],
      ["You promised we'd talk tonight", "I did. Calling you at 9, phone on silent."],
      ["Are we okay?", "We're more than okay. Let's do brunch tomorrow."],
    ],
  },
];

const RESOLVED = [
  { what: "Friday 8:00 PM was double-booked", fix: "Olivia moved to Saturday 7:30 PM" },
  { what: "The same necklace was queued twice", fix: "Second gift swapped" },
  { what: "Lucca was mentioned in the wrong thread", fix: "Draft rewritten" },
];

const ease = [0.16, 1, 0.3, 1] as const;

/** One message and one drafted reply per relationship. Lanes advance in turn, so only one row moves at a time. */
export function LanesBoard() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setTick((value) => value + 1), 3200);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const resolved = RESOLVED[Math.floor(tick / 3) % RESOLVED.length];

  return (
    <div
      className="shadow-float overflow-hidden rounded-lg bg-surface"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="hidden grid-cols-[168px_1fr_120px_1fr] border-b border-line text-[13px] text-faint md:grid">
        <span className="px-5 py-3">Relationship</span>
        <span className="px-5 py-3">Incoming</span>
        <span className="py-3 text-center">Private context</span>
        <span className="px-5 py-3">Your draft</span>
      </div>

      {LANES.map((lane, index) => {
        // Lane 0 advances on ticks 1, 4, 7…, lane 1 on 2, 5, 8…, lane 2 on 3, 6, 9…
        const step = Math.floor((tick + 2 - index) / 3);
        const [incoming, reply] = lane.exchanges[step % lane.exchanges.length];
        return (
          <div
            key={lane.id}
            className="grid gap-3 border-b border-line p-4 md:min-h-[104px] md:grid-cols-[168px_1fr_120px_1fr] md:items-center md:gap-0 md:p-0"
          >
            <div className="flex items-center gap-3 md:px-5">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: lane.color }} />
              <span className="text-[16px] font-semibold tracking-[-0.02em]">{lane.name}</span>
              <span className="ml-auto text-[13px] text-faint md:hidden">{lane.mood}</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                className="grid gap-2 md:col-span-3 md:grid-cols-[1fr_120px_1fr] md:items-center md:gap-0"
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="mr-8 min-h-[58px] rounded-lg border border-line px-3.5 py-2.5 text-[14px] leading-snug md:mx-5 md:min-h-0"
                >
                  {incoming}
                </motion.p>
                <span aria-hidden className="hidden items-center md:flex" style={{ color: lane.color }}>
                  <span className="h-px flex-1 bg-current opacity-50" />
                  <span className="flex size-8 items-center justify-center rounded-full border border-current">
                    <ShieldCheck className="size-4" />
                  </span>
                  <span className="h-px flex-1 bg-current opacity-50" />
                  <ArrowRight className="-ml-2 size-3.5 opacity-70" />
                </span>
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.55, ease }}
                  className="ml-8 min-h-[58px] rounded-lg px-3.5 py-2.5 text-[14px] leading-snug text-white md:mx-5 md:min-h-0"
                  style={{ background: lane.ink }}
                >
                  {reply}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        );
      })}

      <div className="flex min-h-[64px] items-center gap-3 bg-surface px-4 py-3 text-[14px] md:min-h-[52px] md:px-5">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-white">
          <Check className="size-3" strokeWidth={3} />
        </span>
        <p>
          <span className="font-medium">{resolved.what}.</span> <span className="text-muted">{resolved.fix}.</span>
        </p>
      </div>
    </div>
  );
}
