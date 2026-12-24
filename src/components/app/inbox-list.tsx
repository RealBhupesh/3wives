"use client";

import Link from "next/link";
import { formatDistanceToNowStrict } from "date-fns";
import { CalendarX2, CircleCheck, Gift, PenLine, ShieldAlert, Waves } from "lucide-react";
import { useDemo } from "@/lib/store";
import type { WifeId } from "@/lib/types";
import { attentionItems, type AttentionItem } from "./attention";
import { Avatar, ListLabel, rowClass, Spinner } from "./ui";

const ICON: Record<AttentionItem["kind"], { icon: typeof Gift; className: string }> = {
  review: { icon: ShieldAlert, className: "text-red" },
  conflict: { icon: CalendarX2, className: "text-amber" },
  draft: { icon: PenLine, className: "text-accent" },
  date: { icon: Gift, className: "text-faint" },
  mood: { icon: Waves, className: "text-faint" },
};

export function AttentionIcon({ kind }: { kind: AttentionItem["kind"] }) {
  const { icon: Icon, className } = ICON[kind];
  return <Icon className={`size-4 shrink-0 ${className}`} />;
}

const short = (date: Date) =>
  formatDistanceToNowStrict(date)
    .replace(/ seconds?/, "s")
    .replace(/ minutes?/, "m")
    .replace(/ hours?/, "h")
    .replace(/ days?/, "d")
    .replace(/^\d+s$/, "now");

export function PeopleRows({ active }: { active?: WifeId }) {
  const { state, activity } = useDemo();
  return (
    <ul className="space-y-px">
      {state.wives.map((wife) => {
        const last = state.messages.filter((message) => message.wifeId === wife.id).at(-1);
        const busy = activity[wife.id];
        const waiting = Boolean(state.drafts[wife.id]) || state.reviews.some((review) => review.wifeId === wife.id && review.outcome === "reply" && review.status === "open");
        return (
          <li key={wife.id}>
            <Link href={`/dashboard/conversations?wife=${wife.id}`} aria-current={active === wife.id ? "page" : undefined} className={rowClass(active === wife.id)}>
              <Avatar person={wife.id} size={28} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-medium">{wife.name}</span>
                  <span className="shrink-0 text-[12px] text-faint">{last && short(new Date(last.at))}</span>
                </span>
                <span className="flex items-center gap-1.5 text-[12.5px] text-faint">
                  {busy && <Spinner className="size-2.5" />}
                  <span className="min-w-0 flex-1 truncate">
                    {busy === "typing" ? "Typing" : busy === "drafting" ? "Drafting a reply" : `${last?.role === "user" ? "You: " : ""}${last?.text ?? "No messages"}`}
                  </span>
                  {waiting && !busy && (
                    <span className="size-[7px] shrink-0 rounded-full bg-accent">
                      <span className="sr-only">Waiting for you</span>
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function InboxList({ active, activeReview }: { active?: WifeId; activeReview?: string }) {
  const { state } = useDemo();
  const items = attentionItems(state).filter((item) => item.kind !== "draft");
  const done = state.reviews.filter((review) => review.status === "resolved");

  return (
    <nav aria-label="Inbox">
      <PeopleRows active={active} />
      {items.length > 0 && (
        <div className="mt-4">
          <ListLabel count={items.length}>Needs you</ListLabel>
          <ul className="space-y-px">
            {items.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className={rowClass(activeReview === item.id)} aria-current={activeReview === item.id ? "page" : undefined}>
                  <AttentionIcon kind={item.kind} />
                  <span className="truncate">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {done.length > 0 && (
        <div className="mt-4">
          <ListLabel>Settled</ListLabel>
          <ul className="space-y-px">
            {done.map((review) => (
              <li key={review.id}>
                <Link
                  href={`/dashboard/incidents?id=${review.id}`}
                  className={rowClass(activeReview === review.id)}
                  aria-current={activeReview === review.id ? "page" : undefined}
                >
                  <CircleCheck className="size-4 shrink-0 text-green" />
                  <span className="truncate text-muted">{review.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
