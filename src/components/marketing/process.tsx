"use client";

import { Bookmark, Lock, LockOpen, MessagesSquare, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { DraftCard } from "@/components/app/draft-card";
import { AgentTurn, HerMessages } from "@/components/app/thread-parts";
import { Avatar, Did, GroupBar, StatusMark } from "@/components/app/ui";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ActionLink, Pane, Section, SectionHead, Still } from "./section";

const noop = () => {};

function Step({ number, title, body, label, children }: { number: string; title: string; body: string; label: string; children: ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col">
      <div className="h-[340px] overflow-hidden rounded-xl bg-stone p-4 pb-0">
        <Still label={label} className="h-full">
          {children}
        </Still>
      </div>
      <p className="caps mt-5 text-faint">Step {number}</p>
      <h3 className="title mt-2">{title}</h3>
      <p className="lede mt-2 max-w-[420px]">{body}</p>
    </li>
  );
}

const MEMORIES: { id: WifeId; name: string; open: boolean }[] = [
  { id: "sophia", name: "Sophia", open: false },
  { id: "olivia", name: "Olivia", open: false },
  { id: "isabella", name: "Isabella", open: true },
];

const DRAFTS: { id: WifeId; text: string; time: string; waiting?: boolean }[] = [
  { id: "isabella", text: "It does. I'll be at the table at 8:50.", time: "4:17 PM", waiting: true },
  { id: "olivia", text: "I checked. Candles. Actual candles.", time: "1:02 PM" },
  { id: "sophia", text: "Leaving at 8:15. The tin this time.", time: "11:40 AM" },
];

export function Process() {
  return (
    <Section>
      <SectionHead title="Nothing moves without you" body="From her message to your reply, in three steps.">
        <ActionLink href="/engine" variant="outline" arrow>
          Watch it run
        </ActionLink>
      </SectionHead>
      <ol className="mt-12 grid gap-x-4 gap-y-14 lg:grid-cols-3">
        <Step number="1" title="Work out who's asking" body="A message is matched to one person before anything else is read. Only then does her memory open." label="A message from Isabella. Her memory is open for the reply, and Sophia's and Olivia's stay closed.">
          <Pane title="New message" aside={<span className="meta">4:16 PM</span>} className="h-full rounded-b-none">
            <div className="p-4">
              <HerMessages person="isabella" name="Isabella" texts={["Thursday matters to me. I need to know it matters to you."]} />
              <div className="mt-6">
                <GroupBar>Memory</GroupBar>
                {MEMORIES.map((memory) => (
                  <p key={memory.id} className={cn("flex items-center gap-2.5 px-3 py-2", !memory.open && "text-faint")}>
                    <Avatar person={memory.id} size={18} className={cn(!memory.open && "opacity-50 grayscale")} />
                    {memory.name}
                    <span className={cn("ml-auto flex items-center gap-1.5", memory.open && "text-accent-ink")}>
                      {memory.open ? <LockOpen className="size-3.5" strokeWidth={1.75} /> : <Lock className="size-3.5" strokeWidth={1.75} />}
                      {memory.open ? "Open" : "Closed"}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </Pane>
        </Step>
        <Step number="2" title="Draft from what it knows" body="Every line can be traced to something she told you, with the day she said it." label="A draft for Isabella, with the messages and the memory it was written from.">
          <Pane title={<><Avatar person="isabella" size={18} /> Isabella Duarte</>} className="h-full rounded-b-none">
            <div className="p-4">
              <AgentTurn time="4:17 PM">
                <Did icon={MessagesSquare}>Read the last 9 messages</Did>
                <Did icon={Bookmark}>
                  Remembered <span className="text-ink">Being late</span>
                </Did>
                <Did icon={ShieldCheck}>Checked for anything from Sophia or Olivia</Did>
                <DraftCard name="Isabella" version="1 of 2" text="It does. I'll be at the table at 8:50, and there won't be a story." onApprove={noop} onRewrite={noop} />
              </AgentTurn>
            </div>
          </Pane>
        </Step>
        <Step number="3" title="Wait for you" body="Approve it, rewrite it or bin it. 3Wives has no way to send a message by itself." label="Three drafts. Two approved, and one still waiting for you.">
          <Pane title="Drafts" aside="Today" className="h-full rounded-b-none">
            <div className="space-y-4 p-2.5">
              {[true, false].map((waiting) => {
                const rows = DRAFTS.filter((draft) => Boolean(draft.waiting) === waiting);
                const status = waiting ? "waiting" : "done";
                return (
                  <div key={status}>
                    <GroupBar mark={<StatusMark status={status} />} count={rows.length}>
                      {waiting ? "Waiting on you" : "Approved"}
                    </GroupBar>
                    {rows.map((row) => (
                      <div key={row.id} className="flex items-center gap-2.5 px-3 py-2.5">
                        <Avatar person={row.id} size={18} />
                        <span className="min-w-0 flex-1 truncate">{row.text}</span>
                        <span className="meta text-faint">{row.time}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </Pane>
        </Step>
      </ol>
    </Section>
  );
}
