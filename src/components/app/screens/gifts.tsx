"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/store";
import type { Gift, GiftStatus, WifeId } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { inDays } from "../attention";
import { AppPage } from "../page";
import { isWifeId, PeopleFilter, type PersonFilter } from "../people-filter";
import { Avatar, ListLabel } from "../ui";

const COLUMNS: { status: GiftStatus; label: string; empty: string }[] = [
  { status: "idea", label: "Ideas", empty: "No ideas left to decide on" },
  { status: "approved", label: "Chosen", empty: "Nothing chosen yet" },
  { status: "bought", label: "Bought", empty: "Nothing bought yet" },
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
      listTitle="Gifts"
      list={
        <div className="space-y-5">
          <PeopleFilter value={person} onChange={setPerson} meta={(value) => state.gifts.filter((gift) => gift.status === "idea" && (value === "all" || gift.wifeId === value)).length} />
          <div>
            <ListLabel>Budget</ListLabel>
            <dl className="space-y-1.5 px-2">
              {state.wives.map((item) => {
                const over = committed(item.id) > item.budget;
                return (
                  <div key={item.id} className="flex justify-between">
                    <dt>{item.name}</dt>
                    <dd className={cn("text-faint", over && "text-red")}>
                      {formatCurrency(committed(item.id))} of {formatCurrency(item.budget)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      }
      title={<h1 className="font-medium">{person === "all" ? "All gifts" : `Gifts for ${state.wives.find((item) => item.id === person)?.name}`}</h1>}
    >
      <div className="slim-scroll flex-1 overflow-auto">
        <div className="grid gap-x-3 gap-y-6 p-3 md:grid-cols-3">
          {COLUMNS.map((column) => {
            const items = gifts.filter((gift) => gift.status === column.status);
            return (
              <section key={column.status} aria-label={column.label}>
                <h2 className="mb-2 flex h-7 items-center gap-1.5 px-1 font-medium">
                  {column.label} <span className="font-normal text-faint">{items.length}</span>
                </h2>
                <div className="space-y-2">
                  {items.map((gift) => (
                    <GiftCard key={gift.id} gift={gift} highlighted={gift.id === highlighted} remaining={(state.wives.find((item) => item.id === gift.wifeId)?.budget ?? 0) - committed(gift.wifeId)} />
                  ))}
                  {items.length === 0 && <p className="rounded-[10px] border border-dashed border-line-strong px-3 py-6 text-center text-faint">{column.empty}</p>}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppPage>
  );
}

function GiftCard({ gift, highlighted, remaining }: { gift: Gift; highlighted: boolean; remaining: number }) {
  const { state, setGiftStatus } = useDemo();
  const person = state.wives.find((wife) => wife.id === gift.wifeId)!;
  const date = gift.occasion === "Birthday" ? person.birthday : gift.occasion === "Anniversary" ? person.anniversary : null;
  const over = gift.status === "idea" ? gift.price - remaining : 0;

  return (
    <article className={cn("shadow-card rounded-[10px] border bg-white p-3", highlighted ? "border-ink/50" : "border-line")}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium">{gift.name}</h3>
        <span className="shrink-0">{formatCurrency(gift.price)}</span>
      </div>
      <p className="mt-1 text-muted">{gift.reason}</p>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 text-[12.5px] text-faint">
        <Avatar person={gift.wifeId} size={16} />
        {gift.occasion}
        {date && gift.status !== "bought" && `, ${inDays(new Date(date))}`}
      </p>
      {over > 0 && <p className="mt-1 text-[12.5px] text-amber">{formatCurrency(over)} over what&apos;s left for {person.name}</p>}
      {gift.status !== "bought" && (
        <div className="mt-3 flex gap-1.5">
          {gift.status === "idea" ? (
            <Button size="xs" variant="outline" onClick={() => setGiftStatus(gift.id, "approved")}>
              Choose <ArrowRight />
            </Button>
          ) : (
            <>
              <Button size="xs" onClick={() => setGiftStatus(gift.id, "bought")}>
                <Check /> Mark as bought
              </Button>
              <Button size="xs" variant="ghost" onClick={() => setGiftStatus(gift.id, "idea")}>
                <Undo2 /> Put back
              </Button>
            </>
          )}
        </div>
      )}
    </article>
  );
}
