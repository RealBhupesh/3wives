import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LanesBoard } from "./lanes-board";

export function Hero() {
  return (
    <section className="pt-36 md:pt-44" id="top">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="display text-[clamp(42px,6.2vw,80px)] lg:col-span-7">Be fully present in every relationship.</h1>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[460px] text-[17px] leading-[1.6] text-muted md:text-[18px]">
              3Wives remembers what matters to each person, helps you reply with care, and keeps every relationship
              completely private from the others.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/pricing">Start free</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/dashboard">Explore the live demo</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="stage mt-12 md:mt-16">
          <LanesBoard />
        </div>
      </div>
    </section>
  );
}
