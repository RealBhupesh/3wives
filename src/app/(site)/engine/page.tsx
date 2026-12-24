import type { Metadata } from "next";
import { EngineConsole } from "@/components/engine/engine-console";

export const metadata: Metadata = {
  title: "Inference Engine",
  description:
    "Eight deterministic stages between an incoming message and a response: identity resolution, isolated retrieval, emotional analysis, generation, and a cross-context safety check.",
};

const STATS = [
  { label: "p50 latency", value: "286ms" },
  { label: "p95 latency", value: "412ms" },
  { label: "Inferences / min", value: "4.2k" },
  { label: "Safety blocks", value: "0.7%" },
];

export default function EnginePage() {
  return (
    <div className="pt-16">
      <section className="container-page pb-10 pt-20 md:pt-28">
        <h1 className="display max-w-[860px] text-[clamp(40px,5.6vw,68px)]">Eight stages. One identity. Zero leakage.</h1>
        <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-muted">
          The inference engine is a deterministic pipeline, not a prompt. Every message is resolved to one relationship,
          grounded in one namespace, and checked for cross-context exposure before you ever see a draft.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[14px] text-muted">{stat.label}</dt>
              <dd className="text-[28px] font-semibold tracking-[-0.04em] tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <EngineConsole />
      </section>

      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-3">
          {[
            {
              title: "Deterministic routing",
              body: "The same message always resolves to the same relationship and namespace. No sampling in the routing layer.",
            },
            {
              title: "Blocking safety checks",
              body: "Cross-context violations stop the pipeline. The safety layer is not a warning appended to a draft.",
            },
            {
              title: "Human approval only",
              body: "The pipeline ends at a preview. There are no external messaging integrations and no automatic sends.",
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="text-[17px] font-semibold tracking-[-0.01em]">{item.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
