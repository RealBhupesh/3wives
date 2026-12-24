"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/store";
import type { Gift, GiftStatus, WifeId } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { inDays } from "../attention";
import { AppPage, PageTitle } from "../page";
import { isWifeId, PeopleFilter, type PersonFilter } from "../person-filter";
import { Avatar, GroupBar, StatusMark, type Status } from "../ui";

const GROUPS: { status: GiftStatus; label: string; mark: Status; empty: string }[] = [
  { status: "idea", label: "Ideas", mark: "soon", empty: "No ideas left to decide on." },
  { status: "approved", label: "Chosen", mark: "ready", empty: "Nothing chosen yet." },
  { status: "bought", label: "Bought", mark: "done", empty: "Nothing bought yet." },
];

export function GiftsScreen() {
  const params = useSearchParams();
  return <Gifts key={params.toString()} wife={params.get("wife")} highlighted={params.get("id")} />;
}

function Gifts({ wife, highlighted }: { wife: string | null; highlighted: string | null }) {
  const { state } = useDemo();
  const [person, setPerson] = useState<PersonFilter>(isWifeId(wife) ? wife : "all");
  const gifts = state.gifts.filter((gift) => person === "all" || gift.wifeId === person);
  const committed = (id: WifeId) => state.gifts.filter((gift) => gift.wifeId === id && gift.status !== "idea").reduce((sum, gift) => sum + gift.price, 0);

  return (
    <AppPage
      title={<PageTitle>Gifts</PageTitle>}
      toolbar={<PeopleFilter value={person} onChange={setPerson} count={(value) => state.gifts.filter((gift) => gift.status === "idea" && (value === "all" || gift.wifeId === value)).length} />}
      panel={<Budgets committed={committed} />}
      panelTitle="Budgets"
    >
      <div className="slim-scroll flex-1 space-y-4 overflow-y-auto p-2.5">
        {GROUPS.map((group) => {
          const rows = gifts.filter((gift) => gift.status === group.status);
          return (
            <section key={group.status}>
              <GroupBar mark={<StatusMark status={group.mark} />} count={rows.length}>
                {group.label}
              </GroupBar>
              {rows.length === 0 && <p className="px-3 py-3 text-faint">{group.empty}</p>}
              <ul>
                {rows.map((gift) => (
                  <GiftRow key={gift.id} gift={gift} mark={group.mark} highlighted={gift.id === highlighted} remaining={(state.wives.find((item) => item.id === gift.wifeId)?.budget ?? 0) - committed(gift.wifeId)} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </AppPage>
  );
}

function GiftRow({ gift, mark, highlighted, remaining }: { gift: Gift; mark: Status; highlighted: boolean; remaining: number }) {
  const { state, setGiftStatus } = useDemo();
  const person = state.wives.find((wife) => wife.id === gift.wifeId)!;
  const date = gift.occasion === "Birthday" ? person.birthday : gift.occasion === "Anniversary" ? person.anniversary : null;
  const over = gift.status === "idea" ? gift.price - remaining : 0;

  return (
    <li className={cn("flex gap-2.5 border-b border-line px-3 py-3 last:border-b-0 max-sm:flex-wrap", highlighted && "bg-accent-tint")}>
      <StatusMark status={mark} className="mt-[3px]" />
      <div className="min-w-0 flex-1">
        <p className="font-medium">{gift.name}</p>
        <p className="max-w-[70ch] text-muted">{gift.reason}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-faint">
          <Avatar person={gift.wifeId} size={16} />
          {person.name}, {gift.occasion.toLowerCase()}
          {date && gift.status !== "bought" && ` ${inDays(new Date(date))}`}
          {over > 0 && <span className="text-accent-ink">{formatCurrency(over)} over what&apos;s left</span>}
        </p>
      </div>
      <span className="meta mt-[2px] shrink-0">{formatCurrency(gift.price)}</span>
      <div className="flex shrink-0 justify-end gap-1.5 max-sm:w-full max-sm:justify-start max-sm:pl-6 sm:w-[176px]">
        {gift.status === "idea" && (
          <Button size="xs" variant="outline" onClick={() => setGiftStatus(gift.id, "approved")}>
            Choose
          </Button>
        )}
        {gift.status === "approved" && (
          <>
            <Button size="xs" variant="ghost" onClick={() => setGiftStatus(gift.id, "idea")}>
              Put back
            </Button>
            <Button size="xs" variant="outline" onClick={() => setGiftStatus(gift.id, "bought")}>
              Mark bought
            </Button>
          </>
        )}
      </div>
    </li>
  );
}

function Budgets({ committed }: { committed: (id: WifeId) => number }) {
  const { state } = useDemo();
  return (
    <>
      <p className="flex h-11 items-center border-b border-line px-4 font-medium">Budgets</p>
      <ul className="divide-y divide-line px-4">
        {state.wives.map((wife) => {
          const spent = committed(wife.id);
          const over = spent > wife.budget;
          const next = [
            { label: "Birthday", date: wife.birthday },
            { label: "Anniversary", date: wife.anniversary },
          ].sort((a, b) => a.date.localeCompare(b.date))[0];
          return (
            <li key={wife.id} className="py-4">
              <div className="flex items-center gap-2.5">
                <Avatar person={wife.id} size={18} />
                <span className="flex-1">{wife.name}</span>
                <span className={cn("meta", over && "text-red")}>
                  {formatCurrency(spent)} of {formatCurrency(wife.budget)}
                </span>
              </div>
              <div className="mt-3 h-1 bg-stone" aria-hidden="true">
                <div className={cn("h-full", over ? "bg-red" : "bg-ink")} style={{ width: `${Math.min(100, (spent / Math.max(1, wife.budget)) * 100)}%` }} />
              </div>
              <p className="mt-2.5 text-faint">
                {next.label} on {format(new Date(next.date), "MMMM d")}, {inDays(new Date(next.date))}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
