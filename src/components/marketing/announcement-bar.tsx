import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <Link
      href="/engine"
      className="group flex h-9 items-center justify-center gap-3 bg-ink px-4 text-[13px] text-white/70 transition-colors hover:text-white"
    >
      <span className="rounded border border-white/20 px-1.5 py-px text-[11.5px] font-medium text-white">New</span>
      <span className="truncate">
        <span className="text-white">Outlook calendars now sync</span>
        <span className="hidden sm:inline">, so work dinners count as collisions too</span>
      </span>
      <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
