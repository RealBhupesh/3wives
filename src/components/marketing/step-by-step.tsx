"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { Check, Circle } from "lucide-react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, Composer, HerMessages, YourMessages } from "@/components/app/thread-parts";
import { Avatar, rowClass, Spinner } from "@/components/app/ui";
import { AppWindow } from "@/components/app/window";
import { PAINTINGS } from "@/components/brand/paintings";
import { createInitialState } from "@/lib/data";
import { createDraft, findLeak } from "@/lib/inference";
import type { Draft, Intent, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";

const PEOPLE: { id: WifeId; name: string; message: string }[] = [
  { id: "sophia", name: "Sophia", message: "Come home before nine and I'll pretend I haven't been negotiating with a tile for two hours." },
  { id: "olivia", name: "Olivia", message: "dinner friday? i'm not doing the thing where we decide at 7pm again" },
  { id: "isabella", name: "Isabella", message: "Thursday matters to me. I need to know it matters to you." },
];

const SUBJECT: Record<Intent, string> = {
  suspicion: "A question that needs a careful answer",
  apology: "An apology",
  date: "A plan, and whether you'll keep it",
  gift: "A gift",
  affection: "Something affectionate",
  support: "She needs a hand",
  greeting: "A hello",
  logistics: "Arrangements",
  generic: "Nothing specific, so it stays general",
};

const TITLES = [
  "Match the message to one person",
  "Open her memory and nobody else's",
  "Work out what she's really asking",
  "Find what matters for this reply",
  "Look at the calendar",
  "Write it in your voice",
  "Check for anyone else's details",
  "Wait for you",
];

interface Run {
  message: string;
  draft: Draft;
  results: string[];
}

function prepare(wifeId: WifeId, message: string): Run {
  const state = createInitialState();
  const now = new Date().toISOString();
  state.messages.push({ id: "typed", wifeId, role: "wife", text: message, at: now });
  const draft = createDraft(state, wifeId);
  const name = (id: WifeId) => state.wives.find((wife) => wife.id === id)!.name;
  const others = state.wives.filter((wife) => wife.id !== wifeId).map((wife) => wife.name);
  const memories = state.memories.filter((memory) => memory.wifeId === wifeId);
  const used = memories.filter((memory) => draft.memoryIds.includes(memory.id)).map((memory) => memory.title);
  const next = state.events.filter((event) => event.wifeId === wifeId && event.start > now).sort((a, b) => a.start.localeCompare(b.start))[0];
  const leak = findLeak(state, wifeId, draft.options[0]);
  return {
    message,
    draft,
    results: [
      name(wifeId),
      `${memories.length} memories open. ${others.join(" and ")} stay closed`,
      SUBJECT[draft.intent],
      used.length > 0 ? used.join(", ") : "Nothing she's told you applies here",
      next ? `Next: ${next.title}, ${format(new Date(next.start), "EEEE h:mm a")}` : "Nothing planned",
      `${draft.options.length} versions`,
      leak ? `Found ${leak.term}` : `Nothing from ${others.join(" or ")}`,
      "Approve it, rewrite it or leave it",
    ],
  };
}

/** One message, eight steps. The results come from the same code as the demo. */
export function StepByStep() {
  const [wifeId, setWifeId] = useState<WifeId>("isabella");
  const [run, setRun] = useState<Run | null>(null);
  const [done, setDone] = useState(0);
  const [approved, setApproved] = useState(false);
  const timers = useRef<number[]>([]);
  const person = PEOPLE.find((item) => item.id === wifeId)!;
  const finished = done >= TITLES.length - 1;

  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const start = useCallback((id: WifeId, message: string) => {
    clear();
    setRun(prepare(id, message));
    setDone(0);
    setApproved(false);
    timers.current = TITLES.slice(0, -1).map((_, index) => window.setTimeout(() => setDone(index + 1), 550 * (index + 1)));
  }, [clear]);
  const choose = (id: WifeId) => {
    setWifeId(id);
    start(id, PEOPLE.find((item) => item.id === id)!.message);
  };

  // Plays once by itself, so the page opens with something to follow.
  useEffect(() => {
    const first = PEOPLE[2];
    timers.current = [window.setTimeout(() => start(first.id, first.message), 900)];
    return clear;
  }, [clear, start]);

  return (
    <div className="relative overflow-hidden px-2.5 pt-8 font-sans sm:px-8 sm:pt-12 lg:px-16 lg:pt-14">
      <Image src={PAINTINGS.wheat} alt="" fill sizes="(min-width: 1280px) 1248px, 100vw" className="object-cover" />
      <AppWindow className="relative rounded-b-none md:h-[600px]">
        <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex gap-1 border-b border-line p-1.5" role="group" aria-label="Who is writing">
              {PEOPLE.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === wifeId} onClick={() => choose(item.id)} className={cn(rowClass(item.id === wifeId), "w-auto gap-1.5 pr-2.5")}>
                  <Avatar person={item.id} size={18} /> {item.name}
                </button>
              ))}
            </div>
            <div className="flex min-h-[250px] flex-1 flex-col gap-4 p-4" aria-live="polite">
              <HerMessages person={wifeId} name={person.name} time="now" texts={[run?.message ?? person.message]} />
              {run && !approved && (
                <AgentTurn time="now">
                  {finished ? (
                    <DraftCard
                      key={run.draft.id}
                      name={person.name}
                      text={run.draft.options[run.draft.index]}
                      onApprove={() => setApproved(true)}
                      onRewrite={() => setRun({ ...run, draft: { ...run.draft, index: (run.draft.index + 1) % run.draft.options.length } })}
                    />
                  ) : (
                    <p className="flex items-center gap-2 text-faint">
                      <Spinner /> {TITLES[done]}
                    </p>
                  )}
                </AgentTurn>
              )}
              {run && approved && (
                <div>
                  <YourMessages texts={[run.draft.options[run.draft.index]]} />
                  <p className="mt-1.5 text-right text-[12px] text-faint">Approved. It&apos;s a demo, so nothing was sent.</p>
                </div>
              )}
            </div>
            <div className="px-4 pb-3">
              <Composer key={wifeId} label={`Write as ${person.name}`} placeholder={`Write something ${person.name} might say`} onSubmit={(message) => start(wifeId, message)} />
            </div>
          </div>
          <ol className="shrink-0 border-line max-lg:border-t lg:w-[360px] lg:border-l">
            {TITLES.map((title, index) => {
              const complete = run !== null && (index < done || (approved && finished));
              const current = run !== null && index === done && !complete;
              return (
                <li key={title} className="flex gap-3 border-b border-line px-4 py-3 last:border-b-0 lg:h-[68px]">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                    {complete ? <Check className="size-4 text-green" /> : current && !finished ? <Spinner /> : <Circle className={cn("size-3", current ? "text-accent" : "text-ink/20")} />}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block font-medium", !complete && !current && "text-faint")}>{title}</span>
                    {(complete || (current && finished)) && <span className="block truncate text-faint">{run!.results[index]}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </AppWindow>
    </div>
  );
}
