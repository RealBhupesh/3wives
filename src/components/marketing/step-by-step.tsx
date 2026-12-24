"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, Composer, HerMessages, YourMessages } from "@/components/app/thread-parts";
import { Avatar, GroupBar, sideRowClass, StatusMark, Working } from "@/components/app/ui";
import { AppWindow } from "@/components/app/window";
import { createInitialState } from "@/lib/data";
import { createDraft, findLeak } from "@/lib/inference";
import type { Draft, Intent, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Ground } from "./section";

const PEOPLE: { id: WifeId; name: string; fullName: string; message: string }[] = [
  { id: "sophia", name: "Sophia", fullName: "Sophia Marchetti", message: "Come home before nine and I'll pretend I haven't been negotiating with a tile for two hours." },
  { id: "olivia", name: "Olivia", fullName: "Olivia Chen-Reyes", message: "dinner friday? i'm not doing the thing where we decide at 7pm again" },
  { id: "isabella", name: "Isabella", fullName: "Isabella Duarte", message: "Thursday matters to me. I need to know it matters to you." },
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

  const chooser = (compact: boolean) => (
    <div role="group" aria-label="Who is writing" className={compact ? "flex gap-1 border-b border-line p-1.5 md:hidden" : "space-y-px"}>
      {PEOPLE.map((item) => (
        <button key={item.id} type="button" aria-pressed={item.id === wifeId} onClick={() => choose(item.id)} className={cn(sideRowClass(item.id === wifeId), compact && "justify-center")}>
          <Avatar person={item.id} size={18} className="-mx-0.5" />
          <span className="truncate">{compact ? item.name : item.fullName}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden rounded-xl border border-line-strong p-2 sm:p-6 lg:px-12 lg:py-11">
      <Ground name="snow" preload />
      <AppWindow className="relative mx-auto max-w-[1360px] md:h-[640px]" conversations={chooser(false)}>
        <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col">
            {chooser(true)}
            <p className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 font-medium max-md:hidden">
              <Avatar person={wifeId} size={16} /> {person.fullName}
            </p>
            <div className="flex min-h-[270px] flex-1 flex-col justify-end gap-5 px-4 py-5 lg:px-7" aria-live="polite">
              <HerMessages person={wifeId} name={person.name} time="now" texts={[run?.message ?? person.message]} />
              {run && !approved && (
                <AgentTurn time="now">
                  {finished ? (
                    <DraftCard
                      key={run.draft.id}
                      name={person.name}
                      text={run.draft.options[run.draft.index]}
                      version={run.draft.options.length > 1 ? `${run.draft.index + 1} of ${run.draft.options.length}` : undefined}
                      onApprove={() => setApproved(true)}
                      onRewrite={() => setRun({ ...run, draft: { ...run.draft, index: (run.draft.index + 1) % run.draft.options.length } })}
                    />
                  ) : (
                    <p className="flex items-center gap-2 text-muted">
                      <Working /> {TITLES[done]}
                    </p>
                  )}
                </AgentTurn>
              )}
              {run && approved && (
                <div>
                  <YourMessages time="now" texts={[run.draft.options[run.draft.index]]} />
                  <p className="mt-2 pl-9 text-faint">Approved. It&apos;s a demo, so nothing was sent.</p>
                </div>
              )}
            </div>
            <div className="px-3 pb-3 lg:px-6 lg:pb-5">
              <Composer key={wifeId} label={`Write as ${person.name}`} placeholder={`Write something ${person.name} might say…`} onSubmit={(message) => start(wifeId, message)} />
            </div>
          </div>
          <div className="shrink-0 border-line p-2.5 max-lg:border-t lg:w-[372px] lg:border-l">
            <GroupBar mark={<StatusMark status={approved ? "done" : finished ? "waiting" : "ready"} />} count={TITLES.length}>
              Steps
            </GroupBar>
            <ol className="pt-1">
              {TITLES.map((title, index) => {
                const complete = run !== null && (index < done || (approved && finished));
                const current = run !== null && index === done && !complete;
                return (
                  <li key={title} className="flex gap-2.5 px-3 py-2 lg:h-[62px]">
                    <span className="mt-[3px] flex size-3.5 shrink-0 items-center justify-center">
                      {complete ? <StatusMark status="done" /> : current ? finished ? <StatusMark status="waiting" /> : <Working className="text-accent" /> : <StatusMark status="soon" className="opacity-50" />}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block", !complete && !current && "text-faint")}>{title}</span>
                      {(complete || (current && finished)) && <span className="block truncate text-faint">{run!.results[index]}</span>}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}
