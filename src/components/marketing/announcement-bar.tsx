import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <Link
      href="/dashboard/memory"
      className="group flex h-9 items-center justify-center gap-2 bg-ink px-4 text-[13px] text-white/75 transition-colors hover:text-white"
    >
      <span className="truncate">
        <span className="font-medium text-white">Introducing Memory 2.0.</span>
        <span className="hidden sm:inline"> It remembers every promise you make.</span>
      </span>
      <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
