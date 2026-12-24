"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Brain, CalendarDays, Download, Gift, Inbox, RotateCcw, Search, Settings, Users, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "@/components/brand/logo";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/controls";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Avatar } from "./ui";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Inbox", icon: Inbox },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/dashboard/memory", label: "Memory", icon: Brain },
  { href: "/dashboard/gifts", label: "Gifts", icon: Gift },
  { href: "/dashboard/relationships", label: "People", icon: Users },
];

function isActive(pathname: string, href: string) {
  if (href !== "/dashboard") return pathname.startsWith(href);
  return pathname === href || pathname.startsWith("/dashboard/conversations") || pathname.startsWith("/dashboard/incidents");
}

const railButton = (active: boolean) =>
  cn(
    "flex size-8 items-center justify-center rounded-[8px] transition-colors",
    active ? "bg-ink/[0.09] text-ink" : "text-muted hover:bg-ink/[0.05] hover:text-ink",
  );

function Hint({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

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
  const pathname = usePathname();
  const { state, hydrated, exportDemo, resetDemo } = useDemo();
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
    <TooltipProvider delayDuration={200}>
      <div className="flex h-dvh flex-col bg-shell text-[13px] leading-[1.45] md:flex-row md:p-1.5 md:pl-0">
        <nav aria-label="Main" className="hidden w-12 shrink-0 flex-col items-center gap-1 pb-1 pt-1 md:flex">
          <Link href="/" aria-label="3Wives website" className="mb-2 flex size-8 items-center justify-center">
            <LogoMark tone="ink" className="size-[22px]" />
          </Link>
          {NAV.map((item) => (
            <Hint key={item.href} label={item.label}>
              <Link href={item.href} aria-label={item.label} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={railButton(isActive(pathname, item.href))}>
                <item.icon className="size-[17px]" strokeWidth={1.75} />
              </Link>
            </Hint>
          ))}
          <span className="my-1.5 h-px w-5 bg-line-strong" />
          <Hint label="Search">
            <button type="button" aria-label="Search" onClick={() => setSearching(true)} className={railButton(false)}>
              <Search className="size-[17px]" strokeWidth={1.75} />
            </button>
          </Hint>
          <span className="flex-1" />
          <Hint label="Settings">
            <Link href="/dashboard/settings" aria-label="Settings" aria-current={pathname.startsWith("/dashboard/settings") ? "page" : undefined} className={railButton(pathname.startsWith("/dashboard/settings"))}>
              <Settings className="size-[17px]" strokeWidth={1.75} />
            </Link>
          </Hint>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Account" className="mt-1 flex size-7 items-center justify-center rounded-full bg-[#4a4d55] text-[11px] font-medium text-white">
              {hydrated ? state.account.name.charAt(0).toUpperCase() : ""}
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="end" className="w-[210px]">
              <div className="px-2.5 py-1.5">
                <p className="truncate font-medium">{state.account.name}</p>
                <p className="truncate text-[12px] text-faint">{state.account.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => exportFile(exportDemo())}>
                <Download className="size-4 text-faint" /> Download demo data
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => {
                  resetDemo();
                  toast("The demo is back to how it started");
                }}
              >
                <RotateCcw className="size-4 text-faint" /> Start the demo over
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/">
                  <ArrowUpRight className="size-4 text-faint" /> Back to the website
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <main id="main" className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-ground md:rounded-[10px] md:shadow-[0_0_0_1px_rgba(9,9,11,0.07)]">
          {/* The saved demo only exists in the browser, so screens wait for it. */}
          <Suspense>{hydrated ? children : null}</Suspense>
        </main>

        <nav aria-label="Main" className="grid h-14 shrink-0 grid-cols-6 border-t border-line bg-ground md:hidden">
          {[...NAV, { href: "/dashboard/settings", label: "Settings", icon: Settings }].map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex flex-col items-center justify-center gap-1 text-[10.5px]", active ? "text-ink" : "text-faint")}>
                <item.icon className="size-[18px]" strokeWidth={active ? 2 : 1.6} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      {hydrated && <SearchDialog open={searching} onOpenChange={setSearching} />}
    </TooltipProvider>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const { state } = useDemo();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const value = query.trim().toLowerCase();
  const results = [
    ...state.wives.map((wife) => ({ id: wife.id, label: wife.name, hint: "Conversation", href: `/dashboard/conversations?wife=${wife.id}`, icon: <Avatar person={wife.id} size={18} /> })),
    ...[...NAV, { href: "/dashboard/settings", label: "Settings", icon: Settings }].map((item) => ({ id: item.href, label: item.label, hint: "Go to", href: item.href, icon: <item.icon className="size-4 text-faint" /> })),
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
      <DialogContent hideClose aria-describedby={undefined} className="top-[30%] max-w-[520px] gap-0 overflow-hidden rounded-[12px] p-0 text-[13px]">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <div className="flex items-center gap-2.5 border-b border-line px-3.5">
          <Search className="size-4 text-faint" />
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
            className="h-11 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint focus-visible:outline-none"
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
              className={cn("flex w-full items-center gap-2.5 rounded-[7px] px-2.5 py-2 text-left", index === active && "bg-ink/[0.055]")}
            >
              <span className="flex w-[18px] justify-center">{item.icon}</span>
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              <span className="text-[12px] text-faint">{item.hint}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
