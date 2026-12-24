import { Check, Lock, LockOpen } from "lucide-react";
import type { ReactNode } from "react";
import { HerMessages } from "@/components/app/thread-parts";
import { Avatar } from "@/components/app/ui";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowLink, Canvas, Pane, Section, Still } from "./section";
import { SourcesStill } from "./stills";

function Step({
  number,
  title,
  body,
  link,
  flip,
  children,
}: {
  number: string;
  title: string;
  body: string;
  link: { href: string; label: string };
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-x-2 gap-y-6 md:grid-cols-2 md:items-end">
      <div className={cn("min-w-0", flip ? "md:order-1" : "md:order-2")}>{children}</div>
      <div className={cn("pb-2", flip ? "md:order-2 md:pl-8" : "md:order-1 md:pr-8")}>
        <p className="text-[24px] tracking-[-0.03em] text-faint">{number}</p>
        <h3 className="mt-1 text-[24px] tracking-[-0.025em]">{title}</h3>
        <p className="lede mt-1.5 max-w-[440px]">{body}</p>
        <ArrowLink href={link.href} className="mt-4">
          {link.label}
        </ArrowLink>
      </div>
    </li>
  );
}

const MEMORIES: { id: WifeId; name: string; open: boolean }[] = [
  { id: "sophia", name: "Sophia", open: false },
  { id: "olivia", name: "Olivia", open: false },
  { id: "isabella", name: "Isabella", open: true },
];

const DRAFTS: { id: WifeId; text: string; state: string; time: string; waiting?: boolean }[] = [
  { id: "isabella", text: "It does. I'll be at the table at 8:50.", state: "Waiting for you", time: "4:17 PM", waiting: true },
  { id: "olivia", text: "I checked. Candles. Actual candles.", state: "Edited and approved", time: "1:02 PM" },
  { id: "sophia", text: "Leaving at 8:15. The tin this time.", state: "Approved", time: "11:40 AM" },
];

export function Process() {
  return (
    <Section>
      <h2 className="heading max-w-[640px]">
        <span className="block text-faint">From her message to your reply,</span>
        nothing moves without you.
      </h2>

      <ol className="mt-12 space-y-16 md:mt-16 md:space-y-2">
        <Step
          number="01"
          title="Work out who's asking"
          body="A message is matched to one person before anything else is read. Only then does her memory open."
          link={{ href: "/engine", label: "Watch it run" }}
        >
          <Canvas painting="wheat" className="h-[380px] md:h-[440px]">
            <Still label="A message from Isabella. Her memory is open for the reply, and Sophia's and Olivia's stay closed." className="absolute -right-10 left-5 top-10 sm:-right-6 sm:left-12 sm:top-14">
              <Pane title="New message" className="h-[420px]">
                <div className="p-4 pr-14">
                  <HerMessages person="isabella" name="Isabella" time="4:16 PM" texts={["Thursday matters to me. I need to know it matters to you."]} />
                  <p className="mb-1.5 mt-6 text-[12px] font-medium text-faint">Memory</p>
                  <ul className="shadow-card divide-y divide-line rounded-[10px] border border-line bg-white">
                    {MEMORIES.map((memory) => (
                      <li key={memory.id} className={cn("flex items-center gap-2.5 px-3 py-2.5", !memory.open && "text-faint")}>
                        <Avatar person={memory.id} size={22} className={cn(!memory.open && "opacity-35")} />
                        <span className="font-medium">{memory.name}</span>
                        <span className={cn("ml-auto flex items-center gap-1.5", memory.open && "text-green")}>
                          {memory.open ? <LockOpen className="size-3.5" /> : <Lock className="size-3.5" />}
                          {memory.open ? "Open for this reply" : "Closed"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Pane>
            </Still>
          </Canvas>
        </Step>

        <Step
          number="02"
          title="Draft from what it remembers"
          body="Every line can be traced to something she told you, with the day she said it."
          link={{ href: "/dashboard/memory", label: "Browse the memories" }}
          flip
        >
          <Canvas painting="storm" className="h-[380px] md:h-[440px]">
            <SourcesStill />
          </Canvas>
        </Step>

        <Step
          number="03"
          title="Wait for you"
          body="Approve it, rewrite it or bin it. 3Wives has no way to send a message by itself."
          link={{ href: "/dashboard/conversations", label: "Try a conversation" }}
        >
          <Canvas painting="lilies" className="h-[380px] md:h-[440px]">
            <Still label="Three drafts. One approved, one edited by you, and one still waiting for you." className="absolute -right-10 left-5 top-14 sm:-right-6 sm:left-12 sm:top-24">
              <Pane title="Drafts" aside={<span className="pr-10 sm:pr-6">Today</span>}>
                <div className="divide-y divide-line">
                  {DRAFTS.map((row) => (
                    <div key={row.id} className="flex items-center gap-3 py-3 pl-3.5 pr-14">
                      <Avatar person={row.id} size={28} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{row.text}</p>
                        <p className="flex items-center gap-1.5 text-faint">
                          {row.waiting ? <span className="mx-[3px] size-[7px] rounded-full bg-accent" /> : <Check className="size-3.5 text-green" />}
                          {row.state}
                        </p>
                      </div>
                      <span className="shrink-0 text-faint">{row.time}</span>
                    </div>
                  ))}
                </div>
              </Pane>
            </Still>
          </Canvas>
        </Step>
      </ol>
    </Section>
  );
}
