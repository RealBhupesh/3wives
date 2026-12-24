"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ActionLink } from "./section";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/engine", label: "How it works" },
  { href: "/#security", label: "Security" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Content fades out under the bar instead of meeting an edge. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[84px] bg-linear-to-b from-ground from-82% to-transparent" />
      <div className="frame relative flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-11">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="caps py-2 transition-colors hover:text-faint aria-[current=page]:text-accent-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ActionLink href="/pricing" variant="outline" size="sm">
            Get started
          </ActionLink>
          <ActionLink href="/dashboard" size="sm">
            Open the demo
          </ActionLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm">
            <Link href="/dashboard">Demo</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="xs" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-ground">
              <SheetTitle>Navigation</SheetTitle>
              <div className="mt-10 flex flex-col gap-1">
                {LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-sm px-3 py-3 text-[20px] tracking-[-0.03em] text-ink transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-sm px-3 py-3 text-[20px] tracking-[-0.03em] text-ink transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  Open the demo
                </Link>
              </div>
              <div className="mt-auto border-t border-line pt-4">
                <Button asChild className="w-full">
                  <Link href="/pricing" onClick={() => setOpen(false)}>
                    Get started
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
