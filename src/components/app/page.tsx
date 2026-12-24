"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { PanelRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SidebarButton } from "./shell";

export const iconButton =
  "flex size-7 shrink-0 items-center justify-center rounded-sm text-muted transition-colors hover:bg-stone hover:text-ink";

/** A view inside the current screen, shown along its top edge. */
export function PageTab({ href, active, children }: { href: string; active?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn("flex h-7 min-w-0 items-center gap-2 rounded-sm px-2.5 transition-colors", active ? "bg-accent-tint text-accent-ink" : "text-muted hover:bg-stone hover:text-ink")}
    >
      {children}
    </Link>
  );
}

/** The page you're on, when it has only one view. */
export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="truncate px-1.5 font-medium">{children}</h1>;
}

/** One screen: a header, an optional toolbar, the content, and a docked panel beside it. */
export function AppPage({
  title,
  actions,
  toolbar,
  panel,
  panelTitle = "Details",
  panelInline,
  children,
}: {
  title: ReactNode;
  actions?: ReactNode;
  toolbar?: ReactNode;
  panel?: ReactNode;
  panelTitle?: string;
  /** The screen shows the panel's contents itself when there is no room for it. */
  panelInline?: boolean;
  children: ReactNode;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [docked, setDocked] = useState(true);

  return (
    <div className="flex min-h-0 min-w-0 flex-1">
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-11 shrink-0 items-center gap-1.5 border-b border-line px-2.5">
          <SidebarButton className={cn(iconButton, "md:hidden")} />
          <div className="hide-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">{title}</div>
          <div className="flex shrink-0 items-center gap-1">
            {actions}
            {panel && (
              <>
                <button
                  type="button"
                  aria-label={docked ? `Hide ${panelTitle.toLowerCase()}` : `Show ${panelTitle.toLowerCase()}`}
                  aria-pressed={docked}
                  onClick={() => setDocked((value) => !value)}
                  className={cn(iconButton, "hidden xl:flex")}
                >
                  <PanelRight className="size-4" strokeWidth={1.75} />
                </button>
                {!panelInline && (
                  <button type="button" aria-label={`Show ${panelTitle.toLowerCase()}`} onClick={() => setSheetOpen(true)} className={cn(iconButton, "xl:hidden")}>
                    <PanelRight className="size-4" strokeWidth={1.75} />
                  </button>
                )}
              </>
            )}
          </div>
        </header>
        {toolbar && <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-line px-2.5 py-1.5">{toolbar}</div>}
        {children}
      </section>

      {panel && docked && (
        <aside aria-label={panelTitle} className="slim-scroll hidden w-[388px] shrink-0 overflow-y-auto border-l border-line xl:block">
          {panel}
        </aside>
      )}
      {panel && !panelInline && (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="right" className="w-[min(390px,94vw)] overflow-y-auto bg-surface p-0 text-[13px]" aria-describedby={undefined}>
            <SheetTitle>{panelTitle}</SheetTitle>
            {panel}
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
