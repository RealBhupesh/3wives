"use client";

import { useState, type ReactNode } from "react";
import { Bookmark, ListTodo, MessagesSquare, PanelRight, ShieldCheck } from "lucide-react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, Composer, composerControl, HerMessages, YourMessages } from "@/components/app/thread-parts";
import { Avatar, Did, GroupBar, rowClass, sideRowClass, StatusMark, type Status } from "@/components/app/ui";
import { AppWindow } from "@/components/app/window";
import { DEMO_NOW, createInitialState } from "@/lib/data";
import { createDraft } from "@/lib/inference";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Ground } from "./section";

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
      { from: "you", time: "2:47 PM", texts: ["I'll come by at 7. Bringing the good olive oil."] },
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
      { from: "you", time: "12:44 PM", texts: ["Booked. 8pm. I'll send the place."] },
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
      { from: "you", time: "10:02 AM", texts: ["I'll be there at 8:50."] },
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

const TODAY: { label: string; status: Status; rows: { person: WifeId; title: string; when: string }[] }[] = [
  {
    label: "Waiting on you",
    status: "waiting",
    rows: [
      { person: "olivia", title: "Olivia asked who Jessica is", when: "2h" },
      { person: "olivia", title: "One ring is on two lists", when: "3h" },
      { person: "sophia", title: "Two plans on Saturday", when: "Nov 21" },
    ],
  },
  {
    label: "Coming up",
    status: "soon",
    rows: [
      { person: "isabella", title: "Dinner, tasting menu", when: "Nov 19" },
      { person: "olivia", title: "Dinner, window table", when: "Nov 20" },
      { person: "olivia", title: "Olivia's birthday", when: "Nov 26" },
      { person: "sophia", title: "Anniversary dinner", when: "Dec 2" },
    ],
  },
];

/** The app, working: switch people, rewrite, edit, write your own, approve. */
export function HeroApp() {
  const [active, setActive] = useState<WifeId>("sophia");
  const [drafts, setDrafts] = useState<Record<string, { options: string[]; index: number }>>({});
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  const [panel, setPanel] = useState<"today" | "memory">("today");

  const thread = THREADS.find((item) => item.id === active)!;
  const { options, index } = drafts[active] ?? { options: thread.drafts, index: 0 };
  const text = options[index];
  const setDraft = (next: { options: string[]; index: number }) => {
    setDrafts((prev) => ({ ...prev, [active]: next }));
    setApproved((prev) => ({ ...prev, [active]: false }));
  };

  const groups = [
    TODAY[0],
    { label: "Ready to approve", status: "ready" as const, rows: THREADS.filter((item) => !approved[item.id]).map((item) => ({ person: item.id, title: `Reply to ${item.name}`, when: item.age })) },
    TODAY[1],
    { label: "Approved", status: "done" as const, rows: THREADS.filter((item) => approved[item.id]).map((item) => ({ person: item.id, title: `Reply to ${item.name}`, when: "now" })) },
  ].filter((group) => group.rows.length > 0);

  return (
    <div className="relative overflow-hidden rounded-xl border border-line-strong p-2 sm:p-6 lg:px-12 lg:py-11">
      <Ground name="snow" preload />
      <AppWindow
        className="relative mx-auto max-w-[1360px] md:h-[690px]"
        conversations={
          <div role="group" aria-label="Choose a conversation" className="space-y-px">
            {THREADS.map((item) => (
              <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)} className={sideRowClass(item.id === active)}>
                <Avatar person={item.id} size={18} className="-mx-0.5" />
                <span className="flex-1 truncate">{item.fullName}</span>
                {approved[item.id] ? <span className="meta text-[11px] text-faint">now</span> : <span className="size-[6px] rounded-full bg-accent" />}
              </button>
            ))}
          </div>
        }
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2.5 max-md:hidden">
            <span className="flex h-7 items-center gap-2 rounded-sm bg-accent-tint px-2.5 text-accent-ink">
              <Avatar person={active} size={16} /> {thread.fullName}
            </span>
            <span className="px-2.5 text-muted">Profile</span>
          </div>
          <div className="flex gap-1 border-b border-line p-1.5 md:hidden" role="group" aria-label="Choose a conversation">
            {THREADS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === active}
                onClick={() => setActive(item.id)}
                className={cn("flex h-8 flex-1 items-center justify-center gap-1.5 rounded-sm", item.id === active ? "bg-accent-tint text-accent-ink" : "text-muted")}
              >
                <Avatar person={item.id} size={18} /> {item.name}
              </button>
            ))}
          </div>

          <div key={active} className="animate-page-in flex min-h-0 flex-1 flex-col justify-end gap-5 px-4 pb-5 pt-5 lg:px-7">
            {thread.turns.map((turn, position) =>
              turn.from === "her" ? (
                <HerMessages key={position} person={active} name={thread.name} time={turn.time} texts={turn.texts} />
              ) : (
                <YourMessages key={position} time={turn.time} texts={turn.texts} />
              ),
            )}
            {approved[active] ? (
              <div aria-live="polite">
                <YourMessages time="now" texts={[text]} />
                <p className="mt-2 pl-9 text-faint">
                  Approved. It&apos;s a demo, so nothing was sent.{" "}
                  <button type="button" className="text-ink underline underline-offset-[3px]" onClick={() => setApproved((prev) => ({ ...prev, [active]: false }))}>
                    Undo
                  </button>
                </p>
              </div>
            ) : (
              <AgentTurn time={thread.draftTime}>
                <Did icon={MessagesSquare}>Read the conversation</Did>
                <Did icon={Bookmark}>
                  Remembered <span className="text-ink">{thread.memories[0].title}</span>
                </Did>
                <Did icon={ShieldCheck}>Checked for anything from {thread.others}</Did>
                <DraftCard
                  name={thread.name}
                  text={text}
                  version={options.length > 1 ? `${index + 1} of ${options.length}` : undefined}
                  onApprove={() => setApproved((prev) => ({ ...prev, [active]: true }))}
                  onRewrite={() => setDraft({ options, index: (index + 1) % options.length })}
                  onEdit={(value) => setDraft({ options: options.map((option, position) => (position === index ? value : option)), index })}
                />
              </AgentTurn>
            )}
          </div>
          <div className="px-3 pb-3 lg:px-6 lg:pb-5">
            <Composer
              key={active}
              label={`Tell 3Wives what to say to ${thread.name}`}
              placeholder={`Tell 3Wives what to say to ${thread.name}…`}
              onSubmit={(instruction) => setDraft({ options: createDraft(createInitialState(DEMO_NOW), active, { instruction }).options, index: 0 })}
              leading={
                <span className={cn(composerControl(true), "hover:bg-accent-tint hover:text-accent-ink")}>
                  <ShieldCheck className="size-3.5" strokeWidth={1.75} /> Only {thread.name}&apos;s memory is open
                </span>
              }
            />
          </div>
        </div>

        <div className="hidden w-[372px] shrink-0 flex-col border-l border-line xl:flex">
          <div className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2.5">
            <PanelButton active={panel === "today"} onClick={() => setPanel("today")}>
              <ListTodo className="size-3.5" strokeWidth={1.75} /> Today
            </PanelButton>
            <PanelButton active={panel === "memory"} onClick={() => setPanel("memory")}>
              <Bookmark className="size-3.5" strokeWidth={1.75} /> Memory
            </PanelButton>
            <PanelRight className="ml-auto mr-1.5 size-4 text-muted" strokeWidth={1.75} aria-hidden="true" />
          </div>
          {panel === "today" ? (
            <div className="space-y-4 p-2.5">
              {groups.map((group) => (
                <div key={group.label}>
                  <GroupBar mark={<StatusMark status={group.status} />} count={group.rows.length}>
                    {group.label}
                  </GroupBar>
                  <ul className="pt-1">
                    {group.rows.map((row) => (
                      <li key={row.title} className={cn(rowClass(), "hover:bg-transparent")}>
                        <StatusMark status={group.status} />
                        <span className="min-w-0 flex-1 truncate">{row.title}</span>
                        <Avatar person={row.person} size={16} />
                        <span className="meta w-[42px] text-right text-faint">{row.when}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div key={active} className="animate-page-in p-2.5">
              <GroupBar mark={<Avatar person={active} size={16} />} count={thread.memories.length}>
                What {thread.name} told you
              </GroupBar>
              <ul className="px-3">
                {thread.memories.map((memory) => (
                  <li key={memory.title} className="border-b border-line py-3 last:border-0">
                    <p className="font-medium">{memory.title}</p>
                    <p className="text-muted">{memory.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </AppWindow>
    </div>
  );
}

function PanelButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={cn("flex h-7 items-center gap-1.5 rounded-sm px-2.5", active ? "bg-stone" : "text-muted hover:text-ink")}>
      {children}
    </button>
  );
}
