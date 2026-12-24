import { HeroApp } from "./hero-app";
import { ActionLink } from "./section";

export function Hero() {
  return (
    <section id="top" className="frame pt-36 md:pt-[172px]">
      <div className="flex flex-col items-center text-center">
        <h1 className="display max-w-[13ch] sm:max-w-[16ch]">One assistant for every relationship you keep</h1>
        <p className="mt-6 max-w-[34ch] font-mono text-[16px] leading-[1.35] tracking-[-0.03em] text-faint sm:max-w-none md:text-[18px]">
          Drafts every reply. Sends nothing without you.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ActionLink href="/dashboard">Open the demo</ActionLink>
          <ActionLink href="/pricing" variant="outline" arrow>
            See pricing
          </ActionLink>
        </div>
      </div>
      <div className="mt-16 md:mt-24">
        <HeroApp />
      </div>
    </section>
  );
}
