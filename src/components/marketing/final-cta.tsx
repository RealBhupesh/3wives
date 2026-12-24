import Image from "next/image";
import { PAINTINGS } from "@/components/brand/paintings";
import { PillLink } from "./section";

export function FinalCta() {
  return (
    <section className="border-b border-line">
      <div className="frame py-4">
        <div className="relative flex min-h-[420px] flex-col justify-between gap-16 overflow-hidden p-6 md:min-h-[520px] md:p-12">
          <Image src={PAINTINGS.cliff} alt="" fill sizes="(min-width: 1280px) 1248px, 100vw" className="object-cover object-[50%_12%]" />
          <h2 className="display relative max-w-[560px]">They remember everything you say. Now you do too.</h2>
          <div className="relative flex flex-wrap gap-2">
            <PillLink href="/pricing">Get started</PillLink>
            <PillLink href="/dashboard" variant="outline">
              Open the demo
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
