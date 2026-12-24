"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarX2, Check, Gift, Lock, ShieldAlert } from "lucide-react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, Composer, HerMessages, WorkLog, YourMessages } from "@/components/app/thread-parts";
import { Avatar, ListLabel, rowClass } from "@/components/app/ui";
import { AppWindow } from "@/components/app/window";
import { PAINTINGS } from "@/components/brand/paintings";
import { DEMO_NOW, createInitialState } from "@/lib/data";
import { createDraft } from "@/lib/inference";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Thread {
  id: WifeId;
  name: string;
  fullName: string;
  age: string;
  turns: { from: "her" | "you"; time: string; texts: string[] }[];
  draftTime: string;
  drafts: string[];
  others: string;
  memories: { title: string; detail: string }[];
}

const THREADS: Thread[] = [
  {
    id: "sophia",
    name: "Sophia",
    fullName: "Sophia Marchetti",
    age: "12m",
    turns: [
      { from: "her", time: "2:46 PM", texts: ["The tile samples arrived. I've narrowed it to two, which is progress, or a hostage situation."] },
      { from: "you", time: "", texts: ["I'll come by at 7. Bringing the good olive oil."] },
      { from: "her", time: "2:50 PM", texts: ["You always say that and then bring the one from the back of the cupboard.", "Come home before nine and I'll pretend I haven't been negotiating with a tile for two hours."] },
    ],
    draftTime: "8:04 PM",
    drafts: ["Leaving at 8:15. I have the good olive oil. The tin this time.", "Home by 8:40. I'm voting for whichever tile is losing."],
    others: "Olivia or Isabella",
    memories: [
      { title: "The olive oil rule", detail: "Single-estate Greek. The tin, not the bottle. She checks." },
      { title: "The Lisbon flights", detail: "Postponed twice. She has a theory about why." },
      { title: "No lilies", detail: "They were at her father's funeral. Not even as filler." },
    ],
  },
  {
    id: "olivia",
    name: "Olivia",
    fullName: "Olivia Chen-Reyes",
    age: "2h",
    turns: [
      { from: "her", time: "12:41 PM", texts: ["genuinely though, dinner friday? i'm not doing the thing where we decide at 7pm again"] },
      { from: "you", time: "", texts: ["Booked. 8pm. I'll send the place."] },
      { from: "her", time: "12:58 PM", texts: ["you said that last time and we ended up at the place with the bad lighting"] },
    ],
    draftTime: "12:59 PM",
    drafts: ["Window table. I asked them about the bulbs. They were concerned for me.", "I checked. Candles. Actual candles."],
    others: "Sophia or Isabella",
    memories: [
      { title: "Lighting is a dealbreaker", detail: "She'll leave a restaurant over fluorescents. Window table or nothing." },
      { title: "Matcha, precisely", detail: "Iced, oat, one extra scoop. Never hot after 11." },
      { title: "Sunday calls to her father", detail: "Call, don't text. He never answers texts." },
    ],
  },
  {
    id: "isabella",
    name: "Isabella",
    fullName: "Isabella Duarte",
    age: "4h",
    turns: [
      { from: "her", time: "9:56 AM", texts: ["I made the reservation. Thursday, 9pm. Do not be late."] },
      { from: "you", time: "", texts: ["I'll be there at 8:50."] },
      { from: "her", time: "10:12 AM", texts: ["You say 8:50. You mean 9:10, smiling, with a story.", "Thursday matters to me. I need to know it matters to you."] },
    ],
    draftTime: "4:17 PM",
    drafts: ["It does. I'll be at the table at 8:50, and there won't be a story.", "Thursday is yours. 8:50, phone off."],
    others: "Sophia or Olivia",
    memories: [
      { title: "Being late", detail: "She'd rather hear “I'm late” than a story about why." },
      { title: "Thursday, 9 PM, Il Fiorista", detail: "Under her name. The table by the kitchen is the good one." },
      { title: "Flamenco, carefully", detail: "She danced until she was 19. Never call it a hobby." },
    ],
  },
];

const NEEDS_YOU = [
  { icon: ShieldAlert, className: "text-red", label: "Olivia asked who Jessica is" },
  { icon: CalendarX2, className: "text-amber", label: "Two plans on Saturday" },
  { icon: Gift, className: "text-faint", label: "Olivia's birthday is in 8 days" },
];

/** The inbox, working: switch people, rewrite, edit, write your own, approve. */
export function HeroApp() {
  const [active, setActive] = useState<WifeId>("sophia");
  const [drafts, setDrafts] = useState<Record<string, { options: string[]; index: number }>>({});
  const [approved, setApproved] = useState<Record<string, boolean>>({});

  const thread = THREADS.find((item) => item.id === active)!;
  const { options, index } = drafts[active] ?? { options: thread.drafts, index: 0 };
  const text = options[index];
  const setDraft = (next: { options: string[]; index: number }) => {
    setDrafts((prev) => ({ ...prev, [active]: next }));
    setApproved((prev) => ({ ...prev, [active]: false }));
  };

  return (
    <div className="relative overflow-hidden px-2.5 pt-8 font-sans sm:px-8 sm:pt-12 lg:px-10 lg:pt-14">
      <Image src={PAINTINGS.cliff} alt="" fill preload sizes="(min-width: 1280px) 1248px, 100vw" className="object-cover object-top" />

      <div className="relative lg:pr-[190px]">
        <AppWindow className="rounded-b-none md:h-[640px]">
          <div className="hidden w-[236px] shrink-0 flex-col border-r border-line px-2 md:flex">
            <p className="flex h-11 items-center px-2 font-semibold">Inbox</p>
            <div className="space-y-px" role="group" aria-label="Choose a conversation">
              {THREADS.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)} className={rowClass(item.id === active)}>
                  <Avatar person={item.id} size={28} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-[12px] text-faint">{item.age}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[12.5px] text-faint">
                      <span className="flex-1 truncate">{approved[item.id] ? "Reply approved" : item.turns.at(-1)!.texts.at(-1)}</span>
                      {!approved[item.id] && <span className="size-[7px] rounded-full bg-accent" />}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4">
              <ListLabel count={NEEDS_YOU.length}>Needs you</ListLabel>
              {NEEDS_YOU.map((item) => (
                <p key={item.label} className="flex items-center gap-2.5 px-2 py-1.5">
                  <item.icon className={cn("size-4 shrink-0", item.className)} />
                  <span className="truncate">{item.label}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 max-md:hidden">
              <Avatar person={active} size={20} />
              <span className="font-medium">{thread.fullName}</span>
            </div>
            <div className="flex gap-1 border-b border-line p-1.5 md:hidden" role="group" aria-label="Choose a conversation">
              {THREADS.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)} className={cn(rowClass(item.id === active), "justify-center gap-1.5 px-1")}>
                  <Avatar person={item.id} size={18} /> {item.name}
                </button>
              ))}
            </div>

            <div key={active} className="animate-page-in flex min-h-0 flex-1 flex-col justify-end gap-4 px-4 pb-4 pt-5 lg:pr-[140px]">
              {thread.turns.map((turn, position) =>
                turn.from === "her" ? (
                  <HerMessages key={position} person={active} name={thread.name} time={turn.time} texts={turn.texts} />
                ) : (
                  <YourMessages key={position} texts={turn.texts} />
                ),
              )}
              {approved[active] ? (
                <div aria-live="polite">
                  <YourMessages texts={[text]} />
                  <p className="mt-1.5 flex items-center justify-end gap-1.5 text-[12px] text-faint">
                    <Check className="size-3.5 text-green" /> Approved. It&apos;s a demo, so nothing was sent.
                    <button type="button" className="text-ink underline underline-offset-2" onClick={() => setApproved((prev) => ({ ...prev, [active]: false }))}>
                      Undo
                    </button>
                  </p>
                </div>
              ) : (
                <AgentTurn time={thread.draftTime}>
                  <WorkLog label="How I got here" steps={["Read the conversation", `Used a memory: ${thread.memories[0].title}`, `Checked the draft for anything from ${thread.others}`]} />
                  <DraftCard
                    name={thread.name}
                    text={text}
                    onApprove={() => setApproved((prev) => ({ ...prev, [active]: true }))}
                    onRewrite={() => setDraft({ options, index: (index + 1) % options.length })}
                    onEdit={(value) => setDraft({ options: options.map((option, position) => (position === index ? value : option)), index })}
                  />
                </AgentTurn>
              )}
            </div>
            <div className="px-4 pb-3 lg:pr-[140px]">
              <Composer
                key={active}
                label={`Tell 3Wives what to say to ${thread.name}`}
                placeholder={`Tell 3Wives what to say to ${thread.name}`}
                onSubmit={(instruction) => setDraft({ options: createDraft(createInitialState(DEMO_NOW), active, { instruction }).options, index: 0 })}
                leading={
                  <span className="flex items-center gap-1.5 pl-1.5">
                    <Lock className="size-3.5" /> Only {thread.name}&apos;s memory is open
                  </span>
                }
              />
            </div>
          </div>
        </AppWindow>

        <div className="shadow-float absolute right-0 top-20 hidden w-[310px] rounded-[12px] bg-ground text-[13px] lg:block">
          <p className="flex h-11 items-center gap-2 border-b border-line px-4 font-medium">
            <Avatar person={active} size={20} /> What it remembers
          </p>
          <ul key={active} className="animate-page-in space-y-2 p-3">
            {thread.memories.map((memory) => (
              <li key={memory.title} className="rounded-[10px] border border-line bg-white px-3 py-2.5">
                <p className="font-medium">{memory.title}</p>
                <p className="mt-0.5 text-faint">{memory.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
