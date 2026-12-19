"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PillLink } from "./cta";
import { LanesBoard } from "./lanes-board";
import { Portrait } from "./art";

const ease = [0.16, 1, 0.3, 1] as const;

const EVENTS = [
  {
    who: "sophia" as const,
    name: "Sophia",
    time: "2 min ago",
    title: "Anniversary dinner booked",
    detail: "Lucca, Friday 8:00 PM. Lilies left off the flower order.",
    tint: "#b4500f",
  },
  {
    who: "olivia" as const,
    name: "Olivia",
    time: "14 min ago",
    title: "Friday clash moved",
    detail: "Dinner moved to Saturday 7:30 PM, with a reason that fits her week.",
    tint: "#4b35d6",
  },
  {
    who: "isabella" as const,
    name: "Isabella",
    time: "1 hr ago",
    title: "Reminder to call at 9",
    detail: "She asked twice this week. Phone goes on silent at 8:55.",
    tint: "#0b7a6b",
  },
];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40" id="top">
      <div aria-hidden className="hero-band absolute inset-x-0 top-[640px] h-[420px] md:top-[600px] md:h-[520px]" />

      <div className="container-page relative">
        <motion.h1 {...rise(0)} className="display max-w-[880px] text-[clamp(42px,6.4vw,84px)]">
          Be fully present in every relationship
        </motion.h1>

        <motion.p {...rise(0.1)} className="mt-7 max-w-[560px] text-[19px] leading-[1.55] text-muted">
          3Wives remembers what matters to each person, helps you reply with care, and keeps every relationship
          completely private from the others.
        </motion.p>

        <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <PillLink href="/pricing">Start free</PillLink>
          <PillLink href="/dashboard" variant="ghost">
            Try the live demo
          </PillLink>
        </motion.div>

        <motion.div
          className="shadow-product mt-16 rounded-2xl bg-white p-2.5 md:mt-20 md:p-3"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px]">
            <LanesBoard />

            <aside aria-label="Recent activity" className="flex flex-col gap-2.5 rounded-xl bg-surface-2 p-3">
              <p className="px-1 pt-1 text-[13px] font-semibold text-ink">Handled while you were in a meeting</p>
              {EVENTS.map((e) => (
                <article key={e.title} className="rounded-lg bg-white p-4 shadow-[0_1px_3px_rgba(50,50,93,0.12)]">
                  <div className="flex items-center gap-2.5">
                    <Portrait spec={e.who} size={28} />
                    <span className="text-[13px] font-semibold">{e.name}</span>
                    <span className="ml-auto text-[12px] text-faint">{e.time}</span>
                  </div>
                  <p className="mt-3 text-[14px] font-semibold" style={{ color: e.tint }}>
                    {e.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{e.detail}</p>
                </article>
              ))}
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
