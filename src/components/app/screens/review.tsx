"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { format } from "date-fns";
import { CircleCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/store";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";
import { InboxList } from "../inbox-list";
import { AppPage } from "../page";
import { AgentTurn } from "../thread-parts";
import { Avatar, Card } from "../ui";

export function ReviewScreen() {
  const params = useSearchParams();
  const { state } = useDemo();
  const review =
    state.reviews.find((item) => item.id === params.get("id")) ?? state.reviews.find((item) => item.status === "open") ?? state.reviews[0];

  return (
    <AppPage
      list={<InboxList activeReview={review.id} />}
      listTitle="Inbox"
      title={
        <>
          <Avatar person={review.wifeId} size={20} />
          <h1 className="truncate font-medium">{review.title}</h1>
        </>
      }
      actions={
        <Button asChild size="xs" variant="outline">
          <Link href={`/dashboard/conversations?wife=${review.wifeId}`}>Open conversation</Link>
        </Button>
      }
    >
      <div className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[680px] px-4 pb-16 pt-6">
          <AgentTurn time={format(new Date(review.openedAt), "MMM d, h:mm a")}>
            <p>{review.summary}</p>
            <p className="pt-2 font-medium">What I know</p>
            <ul className="list-disc space-y-1 pl-4 marker:text-faint">
              {review.found.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="pt-2 font-medium">What I&apos;d do</p>
            <p>{review.advice}</p>
            <div className="pt-2">
              {review.status === "open" ? (
                <Choices key={review.id} review={review} />
              ) : (
                <Card className="flex items-start gap-2.5 px-3.5 py-3">
                  <CircleCheck className="mt-px size-4 shrink-0 text-green" />
                  <p>
                    <span className="font-medium">Settled.</span> {review.resolution}
                  </p>
                </Card>
              )}
            </div>
          </AgentTurn>
        </div>
      </div>
    </AppPage>
  );
}

function Choices({ review }: { review: Review }) {
  const router = useRouter();
  const { resolveReview } = useDemo();
  const [chosen, setChosen] = useState(review.options.find((option) => option.recommended)?.id ?? review.options[0].id);

  return (
    <Card className="overflow-hidden">
      <fieldset>
        <legend className="sr-only">Choose what to do</legend>
        <div className="divide-y divide-line">
          {review.options.map((option) => (
            <label key={option.id} className={cn("flex cursor-pointer gap-3 px-3.5 py-3 transition-colors", chosen === option.id ? "bg-ink/[0.03]" : "hover:bg-ink/[0.015]")}>
              <input
                type="radio"
                name={review.id}
                checked={chosen === option.id}
                onChange={() => setChosen(option.id)}
                className="mt-[3px] size-3.5 shrink-0 accent-[#1f1f1f]"
              />
              <span>
                <span className="font-medium">{option.label}</span>
                {option.recommended && <span className="ml-1.5 text-[12px] text-faint">Suggested</span>}
                <span className="mt-0.5 block text-muted">{option.text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="border-t border-line px-3 py-2.5">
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
    </Card>
  );
}
