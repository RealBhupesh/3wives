"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { CircleHelp, Search, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/store";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";
import { age } from "../attention";
import { AppPage, PageTab } from "../page";
import { AgentTurn } from "../thread-parts";
import { Avatar, Did, GroupBar, rowClass, StatusMark } from "../ui";

export function ReviewScreen() {
  const params = useSearchParams();
  const { state } = useDemo();
  const review =
    state.reviews.find((item) => item.id === params.get("id")) ?? state.reviews.find((item) => item.status === "open") ?? state.reviews[0];

  return (
    <AppPage
      title={
        <>
          <PageTab href="/dashboard">Today</PageTab>
          <PageTab href={`/dashboard/incidents?id=${review.id}`} active>
            <Avatar person={review.wifeId} size={16} />
            <span className="truncate">{review.title}</span>
          </PageTab>
        </>
      }
      panel={<ReviewPanel active={review.id} />}
      panelTitle="All questions"
    >
      <div className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[800px] px-4 pb-16 pt-8 md:px-8">
          <h1 className="mb-6 text-[24px] leading-tight tracking-[-0.03em]">{review.title}</h1>
          <AgentTurn time={format(new Date(review.openedAt), "MMM d, h:mm a")}>
            <Did icon={ShieldAlert}>Stopped before writing anything</Did>
            <p className="max-w-[64ch]">{review.summary}</p>
            <div className="space-y-1.5 pt-3">
              {review.found.map((line) => (
                <Did key={line} icon={Search}>
                  {line}
                </Did>
              ))}
            </div>
            <p className="max-w-[64ch] pt-3">{review.advice}</p>
            {review.status === "open" ? (
              <Choices key={review.id} review={review} />
            ) : (
              <p className="flex items-center gap-2.5 pt-2">
                <StatusMark status="done" />
                <span>
                  <span className="font-medium">Settled.</span> {review.resolution}
                </span>
              </p>
            )}
          </AgentTurn>
          <Button asChild size="xs" variant="ghost" className="ml-6 mt-4">
            <Link href={`/dashboard/conversations?wife=${review.wifeId}`}>Open conversation</Link>
          </Button>
        </div>
      </div>
    </AppPage>
  );
}

function ReviewPanel({ active }: { active: string }) {
  const { state } = useDemo();
  const groups = [
    { label: "Waiting on you", status: "waiting" as const, rows: state.reviews.filter((review) => review.status === "open") },
    { label: "Settled", status: "done" as const, rows: state.reviews.filter((review) => review.status === "resolved") },
  ].filter((group) => group.rows.length > 0);
  return (
    <>
      <div className="flex h-11 items-center gap-1.5 border-b border-line px-4 font-medium">
        <CircleHelp className="size-3.5 text-muted" strokeWidth={1.75} /> Questions <span className="meta text-faint">{state.reviews.length}</span>
      </div>
      <div className="space-y-4 p-2.5">
        {groups.map((group) => (
          <section key={group.label}>
            <GroupBar mark={<StatusMark status={group.status} />} count={group.rows.length}>
              {group.label}
            </GroupBar>
            <ul className="pt-1">
              {group.rows.map((review) => (
                <li key={review.id}>
                  <Link href={`/dashboard/incidents?id=${review.id}`} aria-current={active === review.id ? "page" : undefined} className={rowClass(active === review.id)}>
                    <Avatar person={review.wifeId} size={18} />
                    <span className="min-w-0 flex-1 truncate">{review.title}</span>
                    <span className="meta text-faint">{age(review.openedAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function Choices({ review }: { review: Review }) {
  const router = useRouter();
  const { resolveReview } = useDemo();
  const [chosen, setChosen] = useState(review.options.find((option) => option.recommended)?.id ?? review.options[0].id);

  return (
    <div className="!mt-4 max-w-[600px] overflow-hidden rounded-md border border-line bg-shell">
      <fieldset className="p-1.5">
        <legend className="sr-only">Choose what to do</legend>
        {review.options.map((option, index) => (
          <label key={option.id} className={cn("flex cursor-pointer gap-3 rounded-sm px-2.5 py-2.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-accent", chosen === option.id ? "bg-surface shadow-[0_0_0_1px_var(--color-line-strong)]" : "hover:bg-stone/60")}>
            <input type="radio" name={review.id} checked={chosen === option.id} onChange={() => setChosen(option.id)} className="sr-only" />
            <span className={cn("meta mt-px flex size-[18px] shrink-0 items-center justify-center rounded-xs text-[11px]", chosen === option.id ? "bg-accent text-white" : "bg-stone-2 text-muted")}>{index + 1}</span>
            <span className="min-w-0">
              <span className="font-medium">{option.label}</span>
              {option.recommended && <span className="ml-2 text-faint">Suggested</span>}
              <span className="block text-muted">{option.text}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="border-t border-line p-3">
        <Button
          size="xs"
          onClick={() => {
            resolveReview(review.id, chosen);
            if (review.outcome === "reply") router.push(`/dashboard/conversations?wife=${review.wifeId}`);
            else toast("Settled");
          }}
        >
          {review.outcome === "reply" ? "Use this reply" : "Confirm"}
        </Button>
      </div>
    </div>
  );
}
