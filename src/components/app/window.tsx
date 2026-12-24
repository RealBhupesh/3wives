import type { ReactNode } from "react";
import { Bookmark, CalendarDays, Gift, ListTodo, Search, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, sideRowClass } from "./ui";

const NAV = [
  { icon: ListTodo, label: "Today" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: Bookmark, label: "Memory" },
  { icon: Gift, label: "Gifts" },
];

const Lights = () => (
  <div className="flex h-11 shrink-0 items-center gap-2 px-4" aria-hidden="true">
    {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
      <span key={color} className="size-[11px] rounded-full" style={{ background: color }} />
    ))}
  </div>
);

/** The app as it looks on a desktop, for use on the website. */
export function AppWindow({ conversations, children, className }: { conversations: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("shadow-float flex overflow-hidden rounded-xl bg-surface text-[13px] leading-[1.5]", className)}>
      <div className="hidden w-[222px] shrink-0 flex-col border-r border-line bg-shell md:flex">
        <Lights />
        <div className="px-2" aria-hidden="true">
          <p className="flex h-[30px] items-center gap-2 rounded-sm border border-line bg-surface px-2 text-faint">
            <Search className="size-3.5" strokeWidth={1.75} /> Search or jump to <span className="meta ml-auto text-[11px]">⌘K</span>
          </p>
          <div className="mt-3">
            {NAV.map((item) => (
              <p key={item.label} className={cn(sideRowClass(), "hover:bg-transparent")}>
                <item.icon className="size-3.5 text-muted" strokeWidth={1.75} /> {item.label}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-5 px-2">
          <p className="mb-1 px-2 text-faint">Conversations</p>
          {conversations}
        </div>
        <p className="mt-auto flex items-center gap-2 border-t border-line px-4 py-3" aria-hidden="true">
          <Avatar person="you" size={18} /> Daniel Hart
          <Settings className="ml-auto size-3.5 text-muted" strokeWidth={1.75} />
        </p>
      </div>
      {children}
    </div>
  );
}
