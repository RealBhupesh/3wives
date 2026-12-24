import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Avatar, StatusMark } from "@/components/app/ui";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ActionLink, Ground, Section, SectionHead } from "./section";

const quarter = "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw";

function Card({ href, title, body, children, className }: { href: string; title: string; body: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className="group flex flex-col rounded-xl bg-stone p-2 transition-colors hover:bg-stone-2">
      <span className={cn("relative block h-[216px] overflow-hidden rounded-lg text-[13px] leading-[1.5]", className)} aria-hidden="true">
        {children}
      </span>
      <span className="flex items-center justify-between px-3 pt-4">
        <span className="title">{title}</span>
        <span className="flex size-7 items-center justify-center rounded-sm border border-line-strong transition-colors group-hover:border-ink">
          <ArrowRight className="size-3.5" strokeWidth={1.75} />
        </span>
      </span>
      <span className="lede block px-3 pb-5 pt-2">{body}</span>
    </Link>
  );
}

const MEMORIES = ["No lilies, ever", "The olive oil rule", "The Lisbon flights", "6:40, balcony, no phone"];

const GIFTS: { person: WifeId; name: string; price: string }[] = [
  { person: "sophia", name: "Hand-thrown matcha bowl", price: "$180" },
  { person: "olivia", name: "Rumours, 1977 pressing", price: "$260" },
  { person: "isabella", name: "Front row, flamenco", price: "$220" },
  { person: "sophia", name: "Remainder, first edition", price: "$420" },
  { person: "olivia", name: "Courtside seats", price: "$380" },
];

export function Product() {
  return (
    <Section id="product" className="pt-28 md:pt-36">
      <SectionHead title="Everything she told you, where you need it" body="Four screens, one for each thing that tends to slip. They all read from the same notes.">
        <ActionLink href="/engine" arrow>
          How it works
        </ActionLink>
      </SectionHead>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card href="/dashboard/conversations" title="Replies" body="A draft in your voice, waiting when she writes." className="text-white">
          <Ground name="dusk" sizes={quarter} />
          <span className="absolute inset-x-5 top-6 block space-y-4">
            <span className="flex gap-3">
              <Avatar person="olivia" size={22} />
              <span>dinner friday? i&apos;m not doing the thing where we decide at 7pm again</span>
            </span>
            <span className="flex gap-3">
              <LogoMark tone="white" className="size-[22px] shrink-0" />
              <span className="block rounded-sm border border-white/15 bg-black/40 px-3 py-2.5">
                Window table. I asked them about the bulbs. They were concerned for me.
              </span>
            </span>
          </span>
        </Card>
        <Card href="/dashboard/memory" title="Memory" body="What each person said, and when. Nobody else's is open." className="bg-surface">
          <span className="absolute inset-x-4 top-5 block">
            <span className="flex h-8 items-center gap-2.5 rounded-xs bg-stone px-3 font-medium">
              <Avatar person="sophia" size={16} /> Sophia
            </span>
            {MEMORIES.map((memory) => (
              <span key={memory} className="flex items-center gap-2.5 border-b border-line px-3 py-2">
                <Bookmark className="size-3.5 text-faint" strokeWidth={1.75} /> {memory}
              </span>
            ))}
          </span>
        </Card>
        <Card href="/dashboard/calendar" title="Calendar" body="All three calendars read together, so clashes show early." className="bg-surface">
          <span className="absolute inset-0 grid grid-cols-3">
            {[["Fri", "20"], ["Sat", "21"], ["Sun", "22"]].map(([day, date], index) => (
              <span key={day} className={cn("block py-2 text-center text-faint", index > 0 && "border-l border-line")}>
                {day} <span className="text-ink">{date}</span>
              </span>
            ))}
          </span>
          <span className="absolute inset-x-0 top-9 bottom-0 block border-t border-line" />
          <span className="absolute left-[2%] top-[86px] block h-[76px] w-[29%] border-l-2 border-[#4d6a94] bg-[#e5ebf3] px-2 py-1.5 text-[12px] text-[#28415f]">Window table</span>
          <span className="absolute left-[35%] top-[86px] block h-[100px] w-[15%] border-l-2 border-accent bg-accent-tint" />
          <span className="absolute left-[50.5%] top-[104px] block h-[68px] w-[14.5%] border-l-2 border-accent bg-accent-tint" />
          <span className="absolute left-[34%] top-[60px] flex items-center gap-1.5 text-[12px] text-accent-ink">
            <StatusMark status="waiting" /> Double booked
          </span>
        </Card>
        <Card href="/dashboard/gifts" title="Gifts" body="Ideas from things she mentioned, held to a budget." className="bg-coal text-white">
          <span className="absolute inset-x-5 top-4 block">
            {GIFTS.map((gift) => (
              <span key={gift.name} className="flex items-center gap-2.5 border-b border-white/10 py-[9px]">
                <Avatar person={gift.person} size={18} />
                <span className="flex-1 truncate">{gift.name}</span>
                <span className="meta text-ash">{gift.price}</span>
              </span>
            ))}
          </span>
          <span className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-coal to-transparent" />
        </Card>
      </div>
    </Section>
  );
}

