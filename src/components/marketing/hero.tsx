"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <section className="relative pt-28 md:pt-36" id="top">
      <div className="container-page">
        <motion.h1 {...rise(0)} className="display max-w-[980px] text-[clamp(44px,7.2vw,100px)]">
          Be fully present in every relationship
        </motion.h1>

        <motion.div
          {...rise(0.12)}
          className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-[520px] text-[18px] leading-[1.6] text-muted">
            3Wives remembers what matters to each person, helps you reply with care, and keeps every relationship
            completely private from the others.
          </p>
          <div className="flex shrink-0 flex-col gap-3">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button asChild size="lg" className="group h-12 rounded-[10px] px-6 text-[15px]">
                <Link href="/pricing">
                  Start free
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-[10px] bg-white px-6 text-[15px]">
                <Link href="/dashboard">Try the demo</Link>
              </Button>
            </div>
            <p className="text-[13px] text-faint">Free for one relationship. No card needed.</p>
          </div>
        </motion.div>

        <motion.div
          className="stage stage-olivia mt-14 md:mt-16"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-5">
            <LanesBoard />

            <aside aria-label="Recent activity" className="flex flex-col gap-3">
              <p className="px-1 text-[13px] font-semibold text-[#3a2fa0]">Handled while you were in a meeting</p>
              {EVENTS.map((e) => (
                <article key={e.title} className="rounded-xl border border-ink/[0.07] bg-white p-4">
                  <div className="flex items-center gap-2.5">
                    <Portrait spec={e.who} size={30} />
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
