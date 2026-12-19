import Link from "next/link";
import { ArrowRight } from "lucide-react";

function Arcs() {
  const r = 210;
  const c = 260;
  const gap = 22;
  const arc = (start: number) => {
    const a0 = ((start + gap / 2 - 90) * Math.PI) / 180;
    const a1 = ((start + 120 - gap / 2 - 90) * Math.PI) / 180;
    return `M ${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)}`;
  };
  return (
    <svg viewBox="0 0 520 520" fill="none" className="h-full w-full" aria-hidden>
      {["#f26b1d", "#6e56f8", "#0f9d8a"].map((color, i) => (
        <path key={color} d={arc(i * 120)} stroke={color} strokeWidth="44" strokeLinecap="round" />
      ))}
      <circle cx={c} cy={c} r="40" fill="#fff" />
    </svg>
  );
}

export function FinalCta() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[20px] bg-[#141318] px-6 py-16 text-white sm:px-12 md:py-24 lg:px-16">
        <div aria-hidden className="absolute -right-24 top-1/2 hidden size-[520px] -translate-y-1/2 lg:block">
          <Arcs />
        </div>

        <div className="relative max-w-[600px]">
          <h2 className="display text-[clamp(44px,6.4vw,88px)] text-white">Give every relationship your best</h2>
          <p className="mt-6 max-w-[440px] text-[17px] leading-[1.6] text-white/65">
            Set up in minutes. Your first relationship is free, and nothing is ever sent without your approval.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/pricing"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 text-[14px] font-medium text-ink transition-colors hover:bg-white/90"
            >
              Start free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-[10px] border border-white/20 px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
            >
              Try the demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
