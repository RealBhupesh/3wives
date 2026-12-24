import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Context not found",
  description: "This route does not exist in any namespace.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ground px-6 py-16">
      <div className="relative flex w-full max-w-md flex-col items-center text-center">
        <Logo />

        <p className="mt-12 text-[17px] font-medium tabular-nums text-faint">404</p>

        <h1 className="heading mt-3 text-[clamp(32px,6vw,48px)]">
          This context does not exist.
        </h1>
        <p className="mt-4 max-w-[400px] text-[16px] leading-relaxed text-muted">
          The route you requested is not present in any namespace. Nothing has been leaked. Nothing has been forgotten.
        </p>

        <div className="mt-7 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-line-strong bg-ink/[0.02] px-4 text-[14px] text-ink transition-colors hover:bg-ink/[0.06]"
          >
            <ArrowLeft className="size-3.5" />
            Return to site
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-ink px-4 text-[14px] font-medium text-white transition-colors hover:bg-ink/85"
          >
            Command center
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <p className="mt-9 flex items-center gap-1.5 text-[12px] text-faint">
          <ShieldCheck className="size-3 text-green" />
          3 contexts intact · isolation enforced
        </p>
      </div>
    </main>
  );
}
