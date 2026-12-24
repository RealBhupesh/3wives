"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PillLink } from "./section";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/engine", label: "How it works" },
  { href: "/#security", label: "Security" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b bg-ground/90 backdrop-blur-lg transition-colors duration-300",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-[calc(100%-32px)] max-w-[1280px] items-center justify-between gap-6 md:w-[calc(100%-80px)] md:px-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center md:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="rounded-full px-3 py-1.5 text-[15px] tracking-[-0.01em] transition-colors hover:bg-ink/[0.05] aria-[current=page]:bg-ink/[0.05]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <PillLink href="/dashboard" variant="outline">
            Open the demo
          </PillLink>
          <PillLink href="/pricing">Get started</PillLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm" className="rounded-full">
            <Link href="/dashboard">Demo</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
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
                    className="flex items-center justify-between rounded-md px-3 py-3 text-[17px] text-ink transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-3 text-[17px] text-ink transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  Open the demo
                </Link>
              </div>
              <div className="mt-auto border-t border-line pt-4">
                <Button asChild size="lg" className="w-full rounded-full">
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
