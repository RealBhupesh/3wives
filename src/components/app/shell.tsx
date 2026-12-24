"use client";

import { createContext, Suspense, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Bookmark, CalendarDays, ChevronsUpDown, Download, Gift, ListTodo, PanelLeft, RotateCcw, Search, Settings, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "@/components/brand/logo";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { age, attentionItems, isWaiting } from "./attention";
import { isWifeId } from "./person-filter";
import { Avatar, sideRowClass, Working } from "./ui";

export const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Today", icon: ListTodo },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/dashboard/memory", label: "Memory", icon: Bookmark },
  { href: "/dashboard/gifts", label: "Gifts", icon: Gift },
];

const SearchContext = createContext<() => void>(() => {});

export function exportFile(contents: string) {
  const url = URL.createObjectURL(new Blob([contents], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "3wives-demo.json";
  link.click();
  URL.revokeObjectURL(url);
  toast("Demo data downloaded");
}

export function Shell({ children }: { children: ReactNode }) {
  const { hydrated } = useDemo();
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SearchContext value={() => setSearching(true)}>
      <div className="flex h-dvh bg-surface text-[13px] leading-[1.5]">
        {/* The saved demo only exists in the browser, so everything waits for it. */}
        <Suspense>
          <aside className="hidden w-[236px] shrink-0 border-r border-line bg-shell md:block">{hydrated && <Sidebar />}</aside>
          <main id="main" className="flex min-h-0 min-w-0 flex-1">
            {hydrated ? children : null}
          </main>
        </Suspense>
      </div>
      {hydrated && <SearchDialog open={searching} onOpenChange={setSearching} />}
    </SearchContext>
  );
}

function Sidebar() {
  const pathname = usePathname();
  const params = useSearchParams();
  const openSearch = useContext(SearchContext);
  const { state, activity, exportDemo, resetDemo } = useDemo();
  const inThread = pathname.startsWith("/dashboard/conversations") || pathname.startsWith("/dashboard/relationships");
  const requested = params.get("wife");
  const person = inThread ? (isWifeId(requested) ? requested : "sophia") : null;
  const waiting = attentionItems(state).filter((item) => item.kind !== "date" && item.kind !== "mood").length;

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-11 shrink-0 items-center px-4">
        <Link href="/" aria-label="3Wives website" className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.03em]">
          <LogoMark tone="ink" className="size-[18px]" /> 3Wives
        </Link>
      </div>
      <div className="px-2">
        <button type="button" onClick={openSearch} className="flex h-[30px] w-full items-center gap-2 rounded-sm border border-line bg-surface px-2 text-faint transition-colors hover:border-line-strong">
          <Search className="size-3.5" strokeWidth={1.75} />
          Search or jump to
          <kbd className="meta ml-auto text-[11px]">⌘K</kbd>
        </button>
        <nav aria-label="Main" className="mt-3 space-y-px">
          {NAV.map((item) => {
            const active = item.href === "/dashboard" ? pathname === item.href || pathname.startsWith("/dashboard/incidents") : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={sideRowClass(active)}>
                <item.icon className="size-3.5 text-muted" strokeWidth={1.75} />
                {item.label}
                {item.href === "/dashboard" && waiting > 0 && <span className="meta ml-auto text-[11px] text-faint">{waiting}</span>}
              </Link>
            );
          })}
        </nav>
        <nav aria-label="Conversations" className="mt-6">
          <h2 className="mb-1 px-2 text-faint">Conversations</h2>
          <ul className="space-y-px">
            {state.wives.map((wife) => {
              const last = state.messages.filter((message) => message.wifeId === wife.id).at(-1);
              return (
                <li key={wife.id}>
                  <Link href={`/dashboard/conversations?wife=${wife.id}`} aria-current={person === wife.id ? "page" : undefined} className={sideRowClass(person === wife.id)}>
                    <Avatar person={wife.id} size={18} className="-mx-0.5" />
                    <span className="min-w-0 flex-1 truncate">{wife.fullName}</span>
                    {activity[wife.id] ? (
                      <Working className="text-accent" />
                    ) : isWaiting(state, wife.id) ? (
                      <span className="size-[6px] rounded-full bg-accent">
                        <span className="sr-only">Waiting for you</span>
                      </span>
                    ) : (
                      <span className="meta text-[11px] text-faint">{last && age(last.at)}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-auto flex items-center gap-1 border-t border-line p-2">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Account" className={cn(sideRowClass(), "w-auto flex-1")}>
            <Avatar person="you" size={18} className="-mx-0.5" />
            <span className="truncate">{state.account.name}</span>
            <ChevronsUpDown className="ml-auto size-3 text-faint" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-[220px]">
            <p className="truncate px-2.5 py-1.5 text-[12px] text-faint">{state.account.email}</p>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => exportFile(exportDemo())}>
              <Download className="size-3.5 text-faint" /> Download demo data
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                resetDemo();
                toast("The demo is back to how it started");
              }}
            >
              <RotateCcw className="size-3.5 text-faint" /> Start the demo over
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/">
                <ArrowUpRight className="size-3.5 text-faint" /> Back to the website
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Link
          href="/dashboard/settings"
          aria-label="Settings"
          aria-current={pathname.startsWith("/dashboard/settings") ? "page" : undefined}
          className="flex size-[30px] shrink-0 items-center justify-center rounded-sm text-muted hover:bg-stone aria-[current=page]:bg-stone-2/80 aria-[current=page]:text-ink"
        >
          <Settings className="size-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    </div>
  );
}

/** On a phone the sidebar slides in from this button. */
export function SidebarButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Open menu" className={className}>
        <PanelLeft className="size-4" strokeWidth={1.75} />
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] bg-shell p-0 text-[14px]" aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
        <div
          className="h-full"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a, button:not([aria-haspopup])")) setOpen(false);
          }}
        >
          <Sidebar />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const { state } = useDemo();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const value = query.trim().toLowerCase();
  const results = [
    ...state.wives.map((wife) => ({ id: wife.id, label: wife.fullName, hint: "Conversation", href: `/dashboard/conversations?wife=${wife.id}`, icon: <Avatar person={wife.id} size={18} /> })),
    ...[...NAV, { href: "/dashboard/settings", label: "Settings", icon: Settings }].map((item) => ({ id: item.href, label: item.label, hint: "Go to", href: item.href, icon: <item.icon className="size-3.5 text-faint" strokeWidth={1.75} /> })),
    ...(value
      ? [
          ...state.memories.map((memory) => ({ id: memory.id, label: memory.title, hint: "Memory", href: `/dashboard/memory?id=${memory.id}`, icon: <Avatar person={memory.wifeId} size={18} /> })),
          ...state.events.map((event) => ({ id: event.id, label: event.title, hint: "Plan", href: `/dashboard/calendar?event=${event.id}`, icon: <Avatar person={event.wifeId} size={18} /> })),
          ...state.gifts.map((gift) => ({ id: gift.id, label: gift.name, hint: "Gift", href: `/dashboard/gifts?id=${gift.id}`, icon: <Avatar person={gift.wifeId} size={18} /> })),
        ]
      : []),
  ]
    .filter((item) => item.label.toLowerCase().includes(value))
    .slice(0, 9);
  const active = Math.min(cursor, results.length - 1);

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setQuery("");
      setCursor(0);
    }
  };
  const choose = (index: number) => {
    const item = results[index];
    if (!item) return;
    close(false);
    router.push(item.href);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent hideClose aria-describedby={undefined} className="top-[30%] max-w-[540px] gap-0 overflow-hidden p-0 text-[13px]">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <div className="flex items-center gap-2.5 border-b border-line px-4">
          <Search className="size-3.5 text-faint" />
          <input
            autoFocus
            value={query}
            aria-label="Search people, memories, plans and gifts"
            placeholder="Search people, memories, plans and gifts"
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            onKeyDown={(event) => {
              const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
              if (step) {
                event.preventDefault();
                setCursor(Math.max(0, Math.min(active + step, results.length - 1)));
              } else if (event.key === "Enter") {
                event.preventDefault();
                choose(active);
              }
            }}
            className="h-11 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]"
          />
        </div>
        <div className="p-1.5">
          {results.length === 0 && <p className="px-3 py-8 text-center text-faint">Nothing matches “{query}”</p>}
          {results.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => choose(index)}
              onPointerMove={() => setCursor(index)}
              className={cn("flex h-8 w-full items-center gap-2.5 rounded-sm px-2.5 text-left", index === active && "bg-stone")}
            >
              <span className="flex w-[18px] justify-center">{item.icon}</span>
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              <span className="text-faint">{item.hint}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
