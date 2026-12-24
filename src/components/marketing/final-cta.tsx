import Link from "next/link";
import { Button } from "@/components/ui/button";

const BACKERS = ["Kestrel Partners", "Arden Ventures", "Northfield Capital", "Halcyon Fund"];

export function FinalCta() {
  return (
    <section className="border-t border-line py-16 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="display max-w-[720px] text-[clamp(38px,5.4vw,68px)]">Give every relationship your best.</h2>
          <p className="mt-5 max-w-[480px] text-[17px] leading-[1.6] text-muted">
            Set up in minutes. Your first relationship is free, and nothing is ever sent without your approval.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/pricing">Start free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:sales@3wives.ai?subject=3Wives">Talk to our team</a>
            </Button>
          </div>
        </div>
        <div className="lg:col-span-4">
          <p className="text-[14px] text-faint">Backed by</p>
          <ul className="mt-2 divide-y divide-line border-y border-line text-[15px] font-medium">
            {BACKERS.map((b) => (
              <li key={b} className="py-2.5">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
