"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { format, isSameDay, isToday, isYesterday } from "date-fns";
import { Bookmark, CalendarDays, MessagesSquare, ShieldCheck, ShieldOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { findLeak } from "@/lib/inference";
import { useDemo } from "@/lib/store";
import type { DemoState, Draft, Memory, Message, WifeId } from "@/lib/types";
import { DraftCard } from "../draft-card";
import { DraftControls } from "../draft-controls";
import { MEMORY_KINDS } from "../memory-kinds";
import { AppPage, PageTab } from "../page";
import { isWifeId } from "../person-filter";
import { AgentTurn, Composer, HerMessages, YourMessages } from "../thread-parts";
import { Avatar, Did, GroupBar, rowClass, StatusMark, Working } from "../ui";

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

/** What went into a draft, in the order it happened. */
function DraftSteps({ state, draft }: { state: DemoState; draft: Draft }) {
  const others = state.wives.filter((wife) => wife.id !== draft.wifeId).map((wife) => wife.name);
  const memories = state.memories.filter((memory) => draft.memoryIds.includes(memory.id));
  const count = state.messages.filter((message) => message.wifeId === draft.wifeId).length;
  return (
    <>
      <Did icon={MessagesSquare}>Read the last {count} messages</Did>
      {memories.map((memory) => (
        <Did key={memory.id} icon={Bookmark}>
          Remembered{" "}
          <Link href={`/dashboard/memory?id=${memory.id}`} className="text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-ink">
            {memory.title}
          </Link>
        </Did>
      ))}
      {state.settings.leakCheck ? (
        <Did icon={ShieldCheck}>Checked for anything from {others.join(" or ")}</Did>
      ) : (
        <Did icon={ShieldOff}>Skipped the privacy check, because it&apos;s off</Did>
      )}
    </>
  );
}

/** The two views of a person, shared by the conversation and the profile. */
export function PersonTabs({ id, view }: { id: WifeId; view: "conversation" | "profile" }) {
  const { state } = useDemo();
  const person = state.wives.find((wife) => wife.id === id)!;
  return (
    <>
      <PageTab href={`/dashboard/conversations?wife=${id}`} active={view === "conversation"}>
        <Avatar person={id} size={16} />
        <span className="truncate">{person.fullName}</span>
      </PageTab>
      <PageTab href={`/dashboard/relationships?wife=${id}`} active={view === "profile"}>
        Profile
      </PageTab>
    </>
  );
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

  const status = busy === "typing" ? `${person.name} is typing` : busy === "drafting" ? "3Wives is drafting" : null;

  return (
    <AppPage title={<PersonTabs id={wifeId} view="conversation" />} panel={<ThreadPanel wifeId={wifeId} />} panelTitle={`What 3Wives knows about ${person.name}`}>
      <h1 className="sr-only">Conversation with {person.fullName}</h1>
      <div ref={scroller} className="slim-scroll flex flex-1 flex-col overflow-y-auto">
        <div className="mx-auto mt-auto flex w-full max-w-[800px] flex-col gap-5 px-4 pb-5 pt-6 md:px-8" aria-live="polite">
          {groups.map((group, index) => {
            const day = new Date(group[0].at);
            const newDay = index === 0 || !isSameDay(day, new Date(groups[index - 1][0].at));
            const texts = group.map((message) => message.text);
            return (
              <Fragment key={group[0].id}>
                {newDay && (
                  <p className="flex items-center gap-3 text-faint">
                    <span className="h-px flex-1 bg-line" />
                    {dayLabel(day)}
                    <span className="h-px flex-1 bg-line" />
                  </p>
                )}
                {group[0].role === "wife" ? (
                  <HerMessages person={wifeId} name={person.name} time={clock(group[0].at)} texts={texts} />
                ) : (
                  <YourMessages name={state.account.name.split(" ")[0]} time={clock(group[0].at)} texts={texts} />
                )}
              </Fragment>
            );
          })}

          {busy === "drafting" && (
            <AgentTurn time={format(new Date(), "h:mm a")}>
              <p className="flex items-center gap-2 text-muted">
                <Working /> Reading the conversation and what you know about {person.name}
              </p>
            </AgentTurn>
          )}
          {!busy && draft && (
            <AgentTurn time={clock(draft.at)}>
              <DraftSteps state={state} draft={draft} />
              <DraftCard
                key={draft.id}
                name={person.name}
                text={text}
                version={draft.options.length > 1 ? `${draft.index + 1} of ${draft.options.length}` : undefined}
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
              <p className="max-w-[64ch]">{review.summary}</p>
              <Button asChild size="xs" className="mt-1.5">
                <Link href={`/dashboard/incidents?id=${review.id}`}>See the options</Link>
              </Button>
            </AgentTurn>
          )}
          {!busy && !draft && !review && (
            <div className="pl-9">
              <Button size="xs" variant="outline" onClick={() => startDraft(wifeId)}>
                Draft a reply
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto w-full max-w-[800px] px-3 pb-3 md:px-8 md:pb-5">
        <div className="mb-1.5 flex justify-between gap-4 text-faint">
          <p className="flex items-center gap-2" role="status">
            {status && (
              <>
                <Working /> {status}
              </>
            )}
          </p>
          <p className="truncate">Demo. Nothing is sent, and replies are simulated.</p>
        </div>
        <Composer
          label={`Tell 3Wives what to say to ${person.name}`}
          placeholder={`Tell 3Wives what to say to ${person.name}…`}
          disabled={Boolean(busy)}
          onSubmit={(value) => startDraft(wifeId, value)}
          leading={<DraftControls />}
        />
      </div>
    </AppPage>
  );
}

function ThreadPanel({ wifeId }: { wifeId: WifeId }) {
  const { state } = useDemo();
  const draft = state.drafts[wifeId];
  const memories = state.memories.filter((memory) => memory.wifeId === wifeId);
  const used = memories.filter((memory) => draft?.memoryIds.includes(memory.id));
  const rest = memories.filter((memory) => !used.includes(memory));
  const events = state.events
    .filter((event) => event.wifeId === wifeId && new Date(event.start) > new Date())
    .sort((a, b) => a.start.localeCompare(b.start));
  const plans = [
    { label: "Confirmed", status: "done" as const, rows: events.filter((event) => !event.tentative) },
    { label: "Not confirmed", status: "soon" as const, rows: events.filter((event) => event.tentative) },
  ].filter((group) => group.rows.length > 0);

  return (
    <Tabs defaultValue="memory">
      <TabsList className="sticky top-0 z-10 bg-surface px-2.5">
        <TabsTrigger value="memory">
          <Bookmark className="size-3.5" strokeWidth={1.75} /> Memory <span className="meta text-faint">{memories.length}</span>
        </TabsTrigger>
        <TabsTrigger value="plans">
          <CalendarDays className="size-3.5" strokeWidth={1.75} /> Plans <span className="meta text-faint">{events.length}</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="memory" className="space-y-4 p-2.5">
        {used.length > 0 && (
          <MemoryGroup label="Used in this draft" memories={used} mark={<StatusMark status="waiting" />} />
        )}
        {MEMORY_KINDS.map((kind) => (
          <MemoryGroup key={kind.id} label={kind.label} memories={rest.filter((memory) => memory.kind === kind.id)} mark={<kind.icon className="size-3.5 text-muted" strokeWidth={1.75} />} />
        ))}
      </TabsContent>
      <TabsContent value="plans" className="space-y-4 p-2.5">
        {plans.map((group) => (
          <section key={group.label}>
            <GroupBar mark={<StatusMark status={group.status} />} count={group.rows.length}>
              {group.label}
            </GroupBar>
            <ul className="pt-1">
              {group.rows.map((event) => (
                <li key={event.id}>
                  <Link href={`/dashboard/calendar?event=${event.id}`} className={rowClass()}>
                    <span className="min-w-0 flex-1 truncate">{event.title}</span>
                    <span className="max-w-[110px] truncate text-faint">{event.location}</span>
                    <span className="meta w-[46px] shrink-0 text-right text-faint">{format(new Date(event.start), "MMM d")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </TabsContent>
    </Tabs>
  );
}

function MemoryGroup({ label, mark, memories }: { label: string; mark: ReactNode; memories: Memory[] }) {
  if (memories.length === 0) return null;
  return (
    <section>
      <GroupBar mark={mark} count={memories.length}>
        {label}
      </GroupBar>
      <ul className="pt-1">
        {memories.map((memory) => (
          <li key={memory.id}>
            <Link href={`/dashboard/memory?id=${memory.id}`} className={rowClass()} title={memory.detail}>
              <span className="shrink-0">{memory.title}</span>
              <span className="min-w-0 flex-1 truncate text-faint">{memory.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
