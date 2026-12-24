import { HeroApp } from "./hero-app";
import { PillLink } from "./section";

export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="frame pt-32 md:pt-40">
        <h1 className="display max-w-[620px]">One assistant for every relationship you keep</h1>
        <p className="lede mt-4 max-w-[430px]">
          3Wives remembers what each person told you, drafts replies in your voice, and never lets one conversation
          leak into another.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <PillLink href="/pricing">Get started</PillLink>
          <PillLink href="/dashboard" variant="outline">
            Open the demo
          </PillLink>
        </div>
        <div className="mt-14 md:mt-20">
          <HeroApp />
        </div>
      </div>
    </section>
  );
}
