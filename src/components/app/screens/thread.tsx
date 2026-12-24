"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { format, isSameDay, isToday, isYesterday } from "date-fns";
import { ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { findLeak } from "@/lib/inference";
import { useDemo } from "@/lib/store";
import type { DemoState, Draft, Message, WifeId } from "@/lib/types";
import { inDays } from "../attention";
import { DraftCard } from "../draft-card";
import { InboxList } from "../inbox-list";
import { AppPage } from "../page";
import { isWifeId } from "../people-filter";
import { AgentTurn, Composer, HerMessages, WorkLog, YourMessages } from "../thread-parts";
import { Avatar, Card, Spinner } from "../ui";

const clock = (value: string) => format(new Date(value), "h:mm a");
const dayLabel = (date: Date) => (isToday(date) ? "Today" : isYesterday(date) ? "Yesterday" : format(date, "EEEE, MMMM d"));

/** Consecutive messages from one side of the conversation read as one turn. */
function groupMessages(messages: Message[]) {
  const groups: Message[][] = [];
  for (const message of messages) {
    const group = groups.at(-1);
    if (group && group[0].role === message.role && isSameDay(new Date(group[0].at), new Date(message.at))) group.push(message);
    else groups.push([message]);
  }
  return groups;
}

function draftSteps(state: DemoState, draft: Draft): ReactNode[] {
  const others = state.wives.filter((wife) => wife.id !== draft.wifeId).map((wife) => wife.name);
  const memories = state.memories.filter((memory) => draft.memoryIds.includes(memory.id));
  const count = state.messages.filter((message) => message.wifeId === draft.wifeId).length;
  return [
    `Read the last ${count} messages`,
    ...memories.map((memory) => (
      <Fragment key={memory.id}>
        Used a memory:{" "}
        <Link href={`/dashboard/memory?id=${memory.id}`} className="text-ink underline decoration-ink/20 underline-offset-2 hover:decoration-ink">
          {memory.title}
        </Link>
      </Fragment>
    )),
    state.settings.leakCheck ? `Checked the draft for anything from ${others.join(" or ")}` : "Skipped the privacy check. It's turned off in Settings",
  ];
}

export function ThreadScreen() {
  const params = useSearchParams();
  const requested = params.get("wife");
  const wifeId: WifeId = isWifeId(requested) ? requested : "sophia";
  // Remounting per person resets the scroll position and any half-typed text.
  return <Thread key={wifeId} wifeId={wifeId} />;
}

function Thread({ wifeId }: { wifeId: WifeId }) {
  const { state, activity, startDraft, updateDraft, approveDraft } = useDemo();
  const scroller = useRef<HTMLDivElement>(null);
  const person = state.wives.find((wife) => wife.id === wifeId)!;
  const messages = state.messages.filter((message) => message.wifeId === wifeId);
  const groups = groupMessages(messages);
  const draft = state.drafts[wifeId];
  const busy = activity[wifeId];
  const review = state.reviews.find((item) => item.wifeId === wifeId && item.outcome === "reply" && item.status === "open");
  const text = draft?.options[draft.index] ?? "";
  const leak = draft && state.settings.leakCheck && !draft.allowed ? findLeak(state, wifeId, text) : null;

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages.length, busy, draft?.id]);

  const rewrite = () => {
    if (!draft) return;
    const next = draft.options
      .map((_, offset) => (draft.index + offset + 1) % draft.options.length)
      .find((index) => index !== draft.index && (!state.settings.leakCheck || !findLeak(state, wifeId, draft.options[index])));
    if (next === undefined) startDraft(wifeId);
    else updateDraft(wifeId, { index: next, allowed: false });
  };

  return (
    <AppPage
      list={<InboxList active={wifeId} />}
      listTitle="Inbox"
      title={
        <>
          <Avatar person={wifeId} size={20} />
          <h1 className="truncate font-medium">{person.fullName}</h1>
        </>
      }
      details={<ThreadDetails wifeId={wifeId} />}
      detailsTitle={`About ${person.name}`}
    >
      <div ref={scroller} className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-[680px] flex-col gap-5 px-4 pb-6 pt-5" aria-live="polite">
          {groups.map((group, index) => {
            const day = new Date(group[0].at);
            const newDay = index === 0 || !isSameDay(day, new Date(groups[index - 1][0].at));
            return (
              <Fragment key={group[0].id}>
                {newDay && <p className="text-center text-[12px] text-faint">{dayLabel(day)}</p>}
                {group[0].role === "wife" ? (
                  <HerMessages person={wifeId} name={person.name} time={clock(group[0].at)} texts={group.map((message) => message.text)} />
                ) : (
                  <YourMessages texts={group.map((message) => message.text)} />
                )}
              </Fragment>
            );
          })}

          {busy === "typing" && (
            <p className="flex items-center gap-2.5 text-faint">
              <Avatar person={wifeId} size={26} />
              {person.name} is typing
              <Spinner />
            </p>
          )}
          {busy === "drafting" && (
            <AgentTurn time={format(new Date(), "h:mm a")}>
              <p className="flex items-center gap-2 text-faint">
                <Spinner /> Reading the conversation and your notes on {person.name}
              </p>
            </AgentTurn>
          )}
          {!busy && draft && (
            <AgentTurn time={clock(draft.at)}>
              <WorkLog label="How I got here" steps={draftSteps(state, draft)} />
              <DraftCard
                key={draft.id}
                name={person.name}
                text={text}
                leak={leak}
                onApprove={() => approveDraft(wifeId)}
                onRewrite={rewrite}
                onEdit={(value) =>
                  updateDraft(wifeId, { options: draft.options.map((option, index) => (index === draft.index ? value : option)), allowed: false })
                }
                onAllow={() => updateDraft(wifeId, { allowed: true })}
              />
            </AgentTurn>
          )}
          {!busy && !draft && review && (
            <AgentTurn time={clock(review.openedAt)}>
              <p className="max-w-[56ch]">{review.summary}</p>
              <Button asChild size="xs">
                <Link href={`/dashboard/incidents?id=${review.id}`}>
                  Look at the options <ArrowRight />
                </Link>
              </Button>
            </AgentTurn>
          )}
          {!busy && !draft && !review && (
            <div className="flex justify-center">
              <Button size="xs" variant="outline" onClick={() => startDraft(wifeId)}>
                Draft a reply
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto w-full max-w-[680px] px-4 pb-3">
        <Composer
          label={`Tell 3Wives what to say to ${person.name}`}
          placeholder={`Tell 3Wives what to say to ${person.name}`}
          disabled={Boolean(busy)}
          onSubmit={(value) => startDraft(wifeId, value)}
          leading={
            <span className="flex min-w-0 items-center gap-1.5 pl-1.5">
              <Lock className="size-3.5 shrink-0" />
              <span className="truncate">Demo. Nothing is sent, and her replies are simulated.</span>
            </span>
          }
        />
      </div>
    </AppPage>
  );
}

function ThreadDetails({ wifeId }: { wifeId: WifeId }) {
  const { state } = useDemo();
  const person = state.wives.find((wife) => wife.id === wifeId)!;
  const memories = state.memories.filter((memory) => memory.wifeId === wifeId);
  const events = state.events
    .filter((event) => event.wifeId === wifeId && new Date(event.start) > new Date())
    .sort((a, b) => a.start.localeCompare(b.start));
  const dates = [
    { label: "Birthday", date: new Date(person.birthday) },
    { label: "Anniversary", date: new Date(person.anniversary) },
  ].sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <Tabs defaultValue="memory">
      <TabsList className="sticky top-0 z-10 bg-ground px-2">
        <TabsTrigger value="memory">Memory</TabsTrigger>
        <TabsTrigger value="plans">Plans</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
      </TabsList>
      <TabsContent value="memory" className="space-y-2 p-3">
        {memories.map((memory) => (
          <Link key={memory.id} href={`/dashboard/memory?id=${memory.id}`} className="block">
            <Card className="px-3 py-2.5 transition-colors hover:border-ink/25">
              <p className="font-medium">{memory.title}</p>
              <p className="mt-0.5 line-clamp-2 text-[12.5px] text-faint">{memory.detail}</p>
            </Card>
          </Link>
        ))}
      </TabsContent>
      <TabsContent value="plans" className="p-3">
        <ul className="space-y-px">
          {events.map((event) => (
            <li key={event.id}>
              <Link href={`/dashboard/calendar?event=${event.id}`} className="flex gap-3 rounded-[7px] px-2 py-2 hover:bg-ink/[0.035]">
                <span className="w-9 shrink-0 text-center">
                  <span className="block text-[11px] text-faint">{format(new Date(event.start), "MMM")}</span>
                  <span className="block text-[15px] font-medium leading-tight">{format(new Date(event.start), "d")}</span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{event.title}</span>
                  <span className="block truncate text-[12.5px] text-faint">
                    {format(new Date(event.start), "EEE h:mm a")}, {event.location}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </TabsContent>
      <TabsContent value="about" className="space-y-5 p-4">
        <div>
          <p className="font-medium">{person.occupation}</p>
          <p className="text-faint">{person.city}</p>
        </div>
        <div>
          <p className="mb-1 text-faint">How things are</p>
          <p>{person.moodNote}</p>
        </div>
        <div>
          <p className="mb-1 text-faint">How she writes</p>
          <p>{person.voice}</p>
        </div>
        <dl className="space-y-1.5">
          {dates.map(({ label, date }) => (
            <div key={label} className="flex justify-between">
              <dt className="text-faint">{label}</dt>
              <dd>
                {format(date, "MMM d")}, {inDays(date)}
              </dd>
            </div>
          ))}
        </dl>
        <Button asChild size="xs" variant="outline">
          <Link href={`/dashboard/relationships?wife=${wifeId}`}>Edit profile</Link>
        </Button>
      </TabsContent>
    </Tabs>
  );
}
