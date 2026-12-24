import { Check, Lock, LockOpen } from "lucide-react";
import type { ReactNode } from "react";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowLink, Canvas, Section, Swatch } from "./section";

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
          <Canvas painting="dawn" className="h-[380px] md:h-[440px]">
            <div className="absolute inset-x-6 top-10 sm:inset-x-12 sm:top-14">
              <p className="shadow-float w-fit rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px]">
                Thursday matters to me. I need to know it matters to you.
              </p>
              <ul className="shadow-float mt-5 divide-y divide-line rounded-xl bg-white">
                {MEMORIES.map((memory) => (
                  <li
                    key={memory.id}
                    className={cn("flex items-center gap-3 px-4 py-3.5", !memory.open && "text-faint")}
                  >
                    <Swatch person={memory.id} className={cn("size-7", !memory.open && "opacity-40 grayscale")} />
                    <span className="font-medium">{memory.name}</span>
                    <span className={cn("ml-auto flex items-center gap-1.5 text-[13px]", memory.open && "text-green")}>
                      {memory.open ? <LockOpen className="size-3.5" /> : <Lock className="size-3.5" />}
                      {memory.open ? "Open for this reply" : "Closed"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Canvas>
        </Step>

        <Step
          number="02"
          title="Draft from what it remembers"
          body="Every line can be traced to something she told you, with the day she said it."
          link={{ href: "/dashboard/memory", label: "Browse the memories" }}
          flip
        >
          <Canvas painting="isabella" className="h-[380px] md:h-[440px]">
            <div className="shadow-float absolute -left-4 right-10 top-14 rounded-xl bg-white py-5 pl-9 pr-5 sm:right-24">
              <p className="text-[13px] text-faint">Draft for Isabella</p>
              <p className="mt-2 text-[17px] leading-[1.5]">
                It does. I&apos;ll be at the table <span className="bg-[#dcebe5]">at 8:50</span>, and{" "}
                <span className="bg-[#f7e6da]">there won&apos;t be a story</span>.
              </p>
            </div>
            <div className="shadow-float absolute bottom-10 left-8 right-4 space-y-3 rounded-xl bg-white p-4 sm:left-24 sm:right-8">
              <p className="flex gap-3">
                <span className="mt-1 size-2.5 shrink-0 rounded-sm bg-[#8fb8b0]" />
                <span>
                  &ldquo;Thursday, 9pm. Do not be late.&rdquo;
                  <span className="block text-[13px] text-faint">Isabella, this morning</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="mt-1 size-2.5 shrink-0 rounded-sm bg-[#d99c72]" />
                <span>
                  &ldquo;You mean 9:10, smiling, with a story.&rdquo;
                  <span className="block text-[13px] text-faint">Isabella, this morning</span>
                </span>
              </p>
            </div>
          </Canvas>
        </Step>

        <Step
          number="03"
          title="Wait for you"
          body="Approve it, rewrite it or bin it. 3Wives has no way to send a message by itself."
          link={{ href: "/dashboard/conversations", label: "Try a conversation" }}
        >
          <Canvas painting="dusk" className="h-[380px] md:h-[440px]">
            <div className="shadow-float absolute -right-4 left-6 top-14 rounded-xl bg-white py-2 sm:left-14 sm:top-20">
              {[
                { id: "sophia" as const, text: "Leaving at 8:15. I have the good olive oil.", state: "Approved" },
                { id: "olivia" as const, text: "I checked. Candles. Actual candles.", state: "Rewritten by you" },
                { id: "isabella" as const, text: "It does. I'll be at the table at 8:50.", state: "Waiting for you" },
              ].map((row) => (
                <div key={row.id} className="flex items-center gap-3 border-b border-line py-4 pl-4 pr-9 last:border-0">
                  <Swatch person={row.id} />
                  <div className="min-w-0">
                    <p className="truncate">{row.text}</p>
                    <p className="flex items-center gap-1.5 text-[13px] text-faint">
                      {row.state === "Waiting for you" ? (
                        <span className="size-1.5 rounded-full bg-amber" />
                      ) : (
                        <Check className="size-3.5 text-green" />
                      )}
                      {row.state}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Canvas>
        </Step>
      </ol>
    </Section>
  );
}
