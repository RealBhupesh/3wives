import { LogoMark } from "@/components/brand/logo";
import { ActionLink, Ground } from "./section";

export function FinalCta() {
  return (
    <section className="frame pt-16 md:pt-[72px]">
      <div className="relative flex min-h-[380px] flex-col items-start justify-end overflow-hidden rounded-xl bg-coal p-5 md:min-h-[460px] md:p-9">
        <Ground name="dusk" />
        <LogoMark tone="white" className="relative size-10" />
        <h2 className="heading relative mt-6 max-w-[560px] text-white">They remember everything you say. Now you do too.</h2>
        <ActionLink href="/dashboard" variant="inverse" arrow className="relative mt-7">
          Open the demo
        </ActionLink>
      </div>
    </section>
  );
}
