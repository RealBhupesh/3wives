"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { format } from "date-fns";
import { ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useDemo } from "@/lib/store";
import type { WifeId } from "@/lib/types";
import { age, attentionItems } from "../attention";
import { AppPage, PageTitle } from "../page";
import { DraftControls } from "../draft-controls";
import { Composer, composerControl } from "../thread-parts";
import { Avatar, GroupBar, rowClass, StatusMark, type Status } from "../ui";

interface Row {
  id: string;
  title: string;
  note: string;
  person: WifeId;
  when: string;
  href: string;
}

export function HomeScreen() {
  const router = useRouter();
  const { state, activity, startDraft } = useDemo();
  const [to, setTo] = useState<WifeId>("sophia");
  const person = state.wives.find((wife) => wife.id === to)!;

  const items = attentionItems(state).map((item) => ({ ...item, person: item.wifeId }));
  const groups: { label: string; status: Status; rows: Row[] }[] = [
    { label: "Waiting on you", status: "waiting", rows: items.filter((item) => item.kind === "review" || item.kind === "conflict") },
    { label: "Ready to approve", status: "ready", rows: items.filter((item) => item.kind === "draft") },
    {
      label: "Coming up",
      status: "soon",
      rows: [
        ...items.filter((item) => item.kind === "date" || item.kind === "mood"),
        ...state.events
          .filter((event) => new Date(event.start) > new Date())
          .sort((a, b) => a.start.localeCompare(b.start))
          .slice(0, 4)
          .map((event) => ({ id: event.id, title: event.title, note: event.location, person: event.wifeId, when: format(new Date(event.start), "MMM d"), href: `/dashboard/calendar?event=${event.id}` })),
      ],
    },
    {
      label: "Settled",
      status: "done",
      rows: state.reviews
        .filter((review) => review.status === "resolved")
        .map((review) => ({ id: review.id, title: review.title, note: review.resolution ?? "", person: review.wifeId, when: age(review.openedAt), href: `/dashboard/incidents?id=${review.id}` })),
    },
  ];

  return (
    <AppPage title={<PageTitle>Today</PageTitle>} actions={<span className="meta px-1.5 text-faint">{format(new Date(), "EEE, MMM d")}</span>}>
      <div className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[960px] space-y-4 p-3 md:px-6 md:pt-5">
          {groups
            .filter((group) => group.rows.length > 0)
            .map((group) => (
              <section key={group.label}>
                <GroupBar mark={<StatusMark status={group.status} />} count={group.rows.length}>
                  {group.label}
                </GroupBar>
                <ul className="pt-1">
                  {group.rows.map((row) => (
                    <li key={row.id}>
                      <Link href={row.href} className={rowClass()}>
                        <StatusMark status={group.status} />
                        <span className="min-w-0 truncate max-sm:flex-1 sm:shrink-0">{row.title}</span>
                        <span className="min-w-0 flex-1 truncate text-faint max-sm:hidden">{row.note}</span>
                        <Avatar person={row.person} size={18} />
                        <span className="w-[62px] shrink-0 text-muted max-sm:hidden">{state.wives.find((wife) => wife.id === row.person)?.name}</span>
                        <span className="meta w-[46px] shrink-0 text-right text-faint">{row.when}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      </div>
      <div className="mx-auto w-full max-w-[960px] px-3 pb-3 md:px-6 md:pb-5">
        <p className="mb-1.5 text-right text-faint">A demo with fictional people. Nothing is ever sent.</p>
        <Composer
          label={`What to say to ${person.name}`}
          placeholder={`What should ${person.name} hear? I'll put it in your words.`}
          disabled={Boolean(activity[to])}
          onSubmit={(text) => {
            startDraft(to, text);
            router.push(`/dashboard/conversations?wife=${to}`);
          }}
          leading={
            <>
              <DropdownMenu>
                <DropdownMenuTrigger className={composerControl()}>
                  To <Avatar person={to} size={16} />
                  <span className="text-ink">{person.name}</span>
                  <ChevronDown className="size-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {state.wives.map((wife) => (
                    <DropdownMenuItem key={wife.id} onSelect={() => setTo(wife.id)}>
                      <Avatar person={wife.id} size={18} /> {wife.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <span className="mx-1 h-4 w-px bg-line-strong" />
              <DraftControls />
            </>
          }
        />
      </div>
    </AppPage>
  );
}
