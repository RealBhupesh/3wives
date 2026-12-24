"use client";

import { useState, type ReactNode } from "react";
import { PanelLeft, PanelRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const iconButton =
  "flex size-7 shrink-0 items-center justify-center rounded-[6px] text-faint transition-colors hover:bg-ink/[0.05] hover:text-ink";

/**
 * Every screen is the same three columns: a list to choose from, the thing you
 * chose, and optional details about it. The outer two become sheets when narrow.
 */
export function AppPage({
  list,
  listTitle,
  listActions,
  title,
  actions,
  details,
  detailsTitle = "Details",
  detailsInline,
  children,
}: {
  list: ReactNode;
  listTitle: string;
  listActions?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
  details?: ReactNode;
  detailsTitle?: string;
  /** The screen shows its own details when there is no room for the panel. */
  detailsInline?: boolean;
  children: ReactNode;
}) {
  const [listOpen, setListOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [docked, setDocked] = useState(true);

  return (
    <div className="flex min-h-0 min-w-0 flex-1">
      <aside aria-label={listTitle} className="hidden w-[264px] shrink-0 flex-col border-r border-line lg:flex">
        <div className="flex h-11 shrink-0 items-center justify-between pl-4 pr-2">
          <h2 className="font-semibold">{listTitle}</h2>
          <div className="flex items-center">{listActions}</div>
        </div>
        <div className="slim-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-4">{list}</div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-2.5 lg:pl-4">
          <Sheet open={listOpen} onOpenChange={setListOpen}>
            <SheetTrigger className={cn(iconButton, "lg:hidden")} aria-label={`Open ${listTitle.toLowerCase()} list`}>
              <PanelLeft className="size-4" />
            </SheetTrigger>
            <SheetContent side="left" className="p-0 text-[13px]" aria-describedby={undefined}>
              <SheetTitle className="not-sr-only px-4 pb-1 pt-3.5 font-semibold">{listTitle}</SheetTitle>
              <div className="slim-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-4" onClickCapture={(event) => {
                if ((event.target as HTMLElement).closest("a")) setListOpen(false);
              }}>
                {list}
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex min-w-0 flex-1 items-center gap-2">{title}</div>
          <div className="flex shrink-0 items-center gap-1">
            {actions}
            {details && (
              <>
                <button
                  type="button"
                  aria-label={docked ? "Hide details" : "Show details"}
                  aria-pressed={docked}
                  onClick={() => setDocked((value) => !value)}
                  className={cn(iconButton, "hidden xl:flex")}
                >
                  <PanelRight className="size-4" />
                </button>
                {!detailsInline && (
                  <button type="button" aria-label="Show details" onClick={() => setSheetOpen(true)} className={cn(iconButton, "xl:hidden")}>
                    <PanelRight className="size-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </header>
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">{children}</div>
          {details && docked && (
            <aside aria-label={detailsTitle} className="slim-scroll hidden w-[320px] shrink-0 overflow-y-auto border-l border-line xl:block">
              {details}
            </aside>
          )}
        </div>
      </section>

      {details && !detailsInline && (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="right" className="w-[min(340px,92vw)] overflow-y-auto p-0 pt-8 text-[13px]" aria-describedby={undefined}>
            <SheetTitle>{detailsTitle}</SheetTitle>
            {details}
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

export { iconButton };
