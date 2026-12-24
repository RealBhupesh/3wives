"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useDemo } from "@/lib/store";
import type { WifeId } from "@/lib/types";
import { attentionItems, type AttentionItem } from "../attention";
import { AttentionIcon, InboxList } from "../inbox-list";
import { AppPage } from "../page";
import { Composer } from "../thread-parts";
import { Avatar, Card } from "../ui";

export function HomeScreen() {
  const router = useRouter();
  const { state, activity, startDraft } = useDemo();
  const [to, setTo] = useState<WifeId>("sophia");
  const person = state.wives.find((wife) => wife.id === to)!;
  const items = attentionItems(state);

  return (
    <AppPage list={<InboxList />} listTitle="Inbox" title={<h1 className="font-medium">New message</h1>}>
      <div className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-[600px] flex-col px-4 pb-16 pt-[max(40px,11vh)]">
          <LogoMark tone="ink" className="size-9 self-center" />
          <p className="mb-6 mt-3 text-center font-[family-name:var(--font-display)] text-[22px] tracking-[-0.02em]">What do you want to say?</p>
          <Composer
            large
            label={`What to say to ${person.name}`}
            placeholder={`Tell me what ${person.name} should hear, and I'll put it in your words`}
            disabled={Boolean(activity[to])}
            onSubmit={(text) => {
              startDraft(to, text);
              router.push(`/dashboard/conversations?wife=${to}`);
            }}
            leading={
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-7 items-center gap-1.5 rounded-[7px] px-1.5 text-ink hover:bg-ink/[0.05]">
                  <span className="text-faint">To</span>
                  <Avatar person={to} size={18} />
                  {person.name}
                  <ChevronDown className="size-3.5 text-faint" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {state.wives.map((wife) => (
                    <DropdownMenuItem key={wife.id} onSelect={() => setTo(wife.id)}>
                      <Avatar person={wife.id} size={20} /> {wife.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            }
          />

          {items.length === 0 && <Card className="mt-10 px-4 py-6 text-center text-faint">Nothing is waiting. Go and see someone in person.</Card>}
          <Waiting title="Ready to approve" items={items.filter((item) => item.kind === "draft")} />
          {/* The list column already shows these when there is room for it. */}
          <Waiting title="Needs you" items={items.filter((item) => item.kind !== "draft")} className="lg:hidden" />
          <p className="mt-4 text-center text-[12px] text-faint">This is a demo with made-up people. Nothing is ever sent.</p>
        </div>
      </div>
    </AppPage>
  );
}

function Waiting({ title, items, className }: { title: string; items: AttentionItem[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <section className={className}>
      <h2 className="mb-2 mt-8 font-medium text-faint">{title}</h2>
      <Card className="divide-y divide-line overflow-hidden">
        {items.map((item) => (
          <Link key={item.id} href={item.href} className="group flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-ink/[0.02]">
            {item.kind === "draft" ? <Avatar person={item.wifeId} size={24} /> : <AttentionIcon kind={item.kind} />}
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{item.title}</span>
              <span className="block truncate text-[12.5px] text-faint">{item.note}</span>
            </span>
            <ChevronRight className="size-4 text-faint/60 transition-colors group-hover:text-ink" />
          </Link>
        ))}
      </Card>
    </section>
  );
}
