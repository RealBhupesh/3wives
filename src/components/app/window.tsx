import { Brain, CalendarDays, Gift, Inbox, Search, Settings, Users } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const RAIL = [Inbox, CalendarDays, Brain, Gift, Users];

/** The app as it looks on a desktop, for use on the website. */
export function AppWindow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("shadow-float flex flex-col overflow-hidden rounded-[12px] bg-shell text-[13px] leading-[1.45]", className)}>
      <div className="flex h-8 shrink-0 items-center gap-[7px] px-3.5" aria-hidden="true">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} className="size-[11px] rounded-full" style={{ background: color }} />
        ))}
      </div>
      <div className="flex min-h-0 flex-1 p-1.5 pt-0 md:pl-0">
        <div className="hidden w-12 shrink-0 flex-col items-center gap-1 pb-1 md:flex" aria-hidden="true">
          <LogoMark tone="ink" className="mb-2.5 mt-1.5 size-[22px]" />
          {RAIL.map((Icon, index) => (
            <span key={index} className={cn("flex size-8 items-center justify-center rounded-[8px]", index === 0 ? "bg-ink/[0.09]" : "text-muted")}>
              <Icon className="size-[17px]" strokeWidth={1.75} />
            </span>
          ))}
          <span className="my-1.5 h-px w-5 bg-line-strong" />
          <Search className="size-[17px] text-muted" strokeWidth={1.75} />
          <span className="flex-1" />
          <Settings className="mb-2 size-[17px] text-muted" strokeWidth={1.75} />
          <span className="flex size-7 items-center justify-center rounded-full bg-[#4a4d55] text-[11px] font-medium text-white">D</span>
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden rounded-[8px] bg-ground shadow-[0_0_0_1px_rgba(9,9,11,0.07)]">{children}</div>
      </div>
    </div>
  );
}
