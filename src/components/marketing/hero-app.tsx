"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, Check, Gift, Inbox, Lock, RotateCcw, Search } from "lucide-react";
import { PAINTINGS } from "@/components/brand/paintings";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Swatch } from "./section";

interface Thread {
  id: WifeId;
  name: string;
  time: string;
  messages: { from: "her" | "you"; text: string }[];
  drafts: [string, string];
  used: string;
  memories: { title: string; detail: string }[];
}

const THREADS: Thread[] = [
  {
    id: "sophia",
    name: "Sophia",
    time: "8:04 PM",
    messages: [
      { from: "you", text: "I'll come by at 7. Bringing the good olive oil." },
      { from: "her", text: "You always say that and then bring the one from the back of the cupboard." },
      { from: "you", text: "That's the good one. It has history." },
      { from: "her", text: "Come home before nine and I'll pretend I haven't been negotiating with a tile for two hours." },
    ],
    drafts: [
      "Leaving at 8:15. I have the good olive oil. The tin this time.",
      "Home by 8:40. I'm voting for whichever tile is losing.",
    ],
    used: "The olive oil rule",
    memories: [
      { title: "The olive oil rule", detail: "Single-estate Greek. The tin, not the bottle. She checks." },
      { title: "Anniversary, December 2", detail: "First date was at a tile warehouse. She still brings it up as evidence." },
      { title: "No lilies", detail: "They were at her father's funeral. Not even as filler." },
    ],
  },
  {
    id: "olivia",
    name: "Olivia",
    time: "6:16 PM",
    messages: [
      { from: "her", text: "dinner friday? i'm not doing the thing where we decide at 7pm again" },
      { from: "you", text: "Booked. 8pm. I'll send the place." },
      { from: "her", text: "you said that last time and we ended up at the place with the bad lighting" },
      { from: "you", text: "This one has good lighting." },
      { from: "her", text: "👀" },
    ],
    drafts: [
      "Window table. I asked them about the bulbs. They were concerned for me.",
      "I checked. Candles. Actual candles.",
    ],
    used: "Lighting is a dealbreaker",
    memories: [
      { title: "Lighting is a dealbreaker", detail: "Will leave a restaurant over fluorescents. Window table or nothing." },
      { title: "Birthday, November 26", detail: "Wants a surprise. Hates being surprised badly." },
      { title: "Matcha, precise", detail: "Iced, oat, one extra scoop. Never hot after 11." },
    ],
  },
  {
    id: "isabella",
    name: "Isabella",
    time: "4:16 PM",
    messages: [
      { from: "her", text: "I made the reservation. Thursday, 9pm. Do not be late." },
      { from: "you", text: "I'll be there at 8:50." },
      { from: "her", text: "You say 8:50. You mean 9:10, smiling, with a story." },
      { from: "her", text: "Thursday matters to me. I need to know it matters to you." },
    ],
    drafts: ["It does. I'll be at the table at 8:50, and there won't be a story.", "Thursday is yours. 8:50, phone off."],
    used: "Thursday, 9 PM, Il Fiorista",
    memories: [
      { title: "Thursday, 9 PM, Il Fiorista", detail: "Under her name. The table by the kitchen is the good one." },
      { title: "Flamenco, carefully", detail: "She danced until she was 19. Never call it a hobby." },
      { title: "Natural wine", detail: "No shortcuts. Bodega Garzón is always safe." },
    ],
  },
];

const UPCOMING = [
  { icon: Calendar, label: "Two dinners on Saturday" },
  { icon: Gift, label: "Olivia's birthday, 8 days" },
];

/** Working miniature of the inbox: switch threads, rewrite the draft, approve it. */
export function HeroApp() {
  const [active, setActive] = useState<WifeId>("sophia");
  const [variant, setVariant] = useState<Record<string, number>>({});
  const [approved, setApproved] = useState<Record<string, boolean>>({});

  const thread = THREADS.find((item) => item.id === active) ?? THREADS[0];
  const draft = thread.drafts[(variant[active] ?? 0) % thread.drafts.length];
  const isApproved = approved[active] ?? false;

  return (
    <div className="relative overflow-hidden px-3 pt-6 font-sans text-[14px] leading-[1.45] sm:px-8 sm:pt-12 lg:pl-14 lg:pr-0 lg:pt-16">
      {THREADS.map((item) => (
        <Image
          key={item.id}
          src={PAINTINGS[item.id]}
          alt=""
          fill
          loading={item.id === "sophia" ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 1248px, 100vw"
          className={cn("object-cover transition-opacity duration-700", item.id === active ? "opacity-100" : "opacity-0")}
        />
      ))}

      <div className="relative lg:pr-[230px]">
        <div className="shadow-float grid overflow-hidden rounded-t-xl bg-white md:h-[600px] md:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="border-b border-line bg-[#fafafa] p-2.5 md:border-b-0 md:border-r">
            <div className="hidden items-center justify-between px-2 pb-3 pt-1.5 md:flex">
              <span className="flex items-center gap-2 font-medium">
                <Inbox className="size-4 text-faint" />
                Inbox
              </span>
              <Search className="size-4 text-faint" />
            </div>
            <div className="flex gap-1 md:flex-col" role="group" aria-label="Choose a conversation">
              {THREADS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === active}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors md:flex-none",
                    item.id === active ? "bg-ink/[0.06]" : "hover:bg-ink/[0.03]",
                  )}
                >
                  <Swatch person={item.id} className="size-6 md:size-8" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate font-medium">{item.name}</span>
                      <span className="hidden shrink-0 text-[12px] text-faint md:block">{item.time}</span>
                    </span>
                    <span className="hidden truncate text-[13px] text-faint md:block">
                      {approved[item.id] ? "Reply approved" : item.messages[item.messages.length - 1].text}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="hidden md:block">
              <p className="px-2 pb-1 pt-6 text-[13px] text-faint">Coming up</p>
              {UPCOMING.map((item) => (
                <p key={item.label} className="flex items-center gap-2.5 px-2 py-1.5">
                  <item.icon className="size-4 shrink-0 text-faint" />
                  <span className="truncate">{item.label}</span>
                </p>
              ))}
            </div>
          </aside>

          <div className="flex min-h-[470px] min-w-0 flex-col">
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-line px-4 lg:pr-[130px]">
              <span className="font-medium">{thread.name}</span>
              <span className="flex items-center gap-1.5 text-[13px] text-faint">
                <Lock className="size-3.5" />
                Private to this thread
              </span>
            </div>

            <div key={active} className="animate-page-in flex flex-1 flex-col justify-end gap-2.5 p-4 lg:pr-[130px]">
              {thread.messages.map((message) => (
                <p
                  key={message.text}
                  className={cn(
                    "max-w-[82%] rounded-2xl px-3.5 py-2",
                    message.from === "you" ? "self-end bg-ink text-white" : "self-start bg-ink/[0.05]",
                  )}
                >
                  {message.text}
                </p>
              ))}
              {isApproved && (
                <p className="max-w-[82%] self-end rounded-2xl bg-ink px-3.5 py-2 text-white">{draft}</p>
              )}
            </div>

            <div className="p-4 pt-1 lg:pr-[130px]" aria-live="polite">
              {isApproved ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3 text-faint">
                  <span className="flex items-center gap-2">
                    <Check className="size-4 text-green" />
                    Approved. This is a demo, so nothing was sent.
                  </span>
                  <button
                    type="button"
                    className="shrink-0 text-ink underline-offset-4 hover:underline"
                    onClick={() => setApproved((state) => ({ ...state, [active]: false }))}
                  >
                    Undo
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-line-strong p-3.5">
                  <p className="text-[13px] text-faint">Draft in your voice</p>
                  <p className="mt-1 min-h-[42px] text-[15px]">{draft}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setApproved((state) => ({ ...state, [active]: true }))}
                      className="h-8 rounded-lg bg-ink px-3 text-[13px] font-medium text-white transition-colors hover:bg-ink/80"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => setVariant((state) => ({ ...state, [active]: (state[active] ?? 0) + 1 }))}
                      className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] text-muted transition-colors hover:bg-ink/[0.05]"
                    >
                      <RotateCcw className="size-3.5" />
                      Rewrite
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shadow-float absolute right-12 top-14 hidden w-[300px] rounded-xl bg-white p-5 lg:block">
          <div className="flex items-center gap-3">
            <Swatch person={active} className="size-10" />
            <div>
              <p className="text-[17px] font-medium leading-tight tracking-[-0.02em]">{thread.name}</p>
              <p className="text-[13px] text-faint">What 3Wives remembers</p>
            </div>
          </div>
          <ul key={active} className="animate-page-in mt-4 divide-y divide-line border-t border-line">
            {thread.memories.map((memory) => (
              <li key={memory.title} className="py-3 last:pb-0">
                <p className="font-medium">{memory.title}</p>
                <p className="mt-0.5 text-[13px] text-faint">{memory.detail}</p>
                {memory.title === thread.used && <p className="mt-1.5 text-[13px] text-green">Used in this draft</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
