import Link from "next/link";
import { Circle } from "lucide-react";
import { createInitialState, DEMO_NOW } from "@/lib/data";
import { IdentityAvatar } from "@/components/brand/identity-avatar";
import { LineChart, Ring, Sparkline } from "@/components/charts";
import { ArrowLink, SectionHeading } from "./section";
import { cn } from "@/lib/utils";

const NAV = ["Command Center", "Relationship Intelligence", "Conversations", "Memory Vault", "Calendar & Collisions", "Gift Intelligence", "Incident Center"];

export function DashboardPreview() {
  const data = createInitialState(DEMO_NOW);
  const series = [
    { key: "sophia", label: "Sophia", color: "#f26b1d", values: data.analytics.stability.map((point) => point.sophia) },
    { key: "olivia", label: "Olivia", color: "#6e56f8", values: data.analytics.stability.map((point) => point.olivia) },
    { key: "isabella", label: "Isabella", color: "#0f9d8a", values: data.analytics.stability.map((point) => point.isabella) },
  ];

  return (
    <section className="border-t border-line py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          title="One screen for every version of your life."
          description="Relationship health, conversation coverage, emotional debt, gift spend and collisions, resolved into a single operational picture."
          action={<ArrowLink href="/dashboard">Open the live demo</ArrowLink>}
        />

        <div className="shadow-float mt-10 overflow-hidden rounded-lg bg-ground md:mt-12">
          <div className="flex h-10 items-center justify-between border-b border-line px-3">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" />
              <span className="text-[12px] text-muted">3wives OS · command center</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-[12px] text-faint sm:block">⌘K</span>
              <span className="flex items-center gap-1.5 rounded-full border border-green/20 bg-green/[0.05] px-2 py-0.5 tabular-nums text-[11px] text-green">
                <span className="size-1 rounded-full bg-green" />
                Operational
              </span>
            </div>
          </div>

          <div className="flex">
            <aside className="hidden w-[210px] shrink-0 flex-col border-r border-line bg-surface p-2.5 md:flex">
              <p className="px-2 pb-2 pt-1 tabular-nums text-[11px] text-faint">Workspace</p>
              {NAV.map((item, index) => (
                <span
                  key={item}
                  className={cn(
                    "flex items-center gap-2 rounded px-2 py-[7px] text-[12px]",
                    index === 0 ? "bg-ink/[0.05] text-ink" : "text-muted/70",
                  )}
                >
                  <span className={cn("size-1 rounded-full", index === 0 ? "bg-accent" : "bg-ink/15")} />
                  <span className="truncate">{item}</span>
                  {item === "Incident Center" && (
                    <span className="ml-auto rounded-sm bg-red/15 px-1 tabular-nums text-[11px] text-red">2</span>
                  )}
                </span>
              ))}
              <div className="mt-auto rounded border border-line bg-ink/[0.02] p-2">
                <p className="tabular-nums text-[11px] text-faint">Plan</p>
                <p className="mt-0.5 text-[12px] text-ink">Trio</p>
                <p className="tabular-nums text-[11px] text-green">3 / 3 namespaces</p>
              </div>
            </aside>

            <div className="min-w-0 flex-1 p-4 md:p-6">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[16px] font-medium tracking-[-0.02em] md:text-[19px]">Good evening, Commander.</p>
                  <p className="mt-0.5 text-[12px] text-muted">Your relationship infrastructure is operating normally.</p>
                </div>
                <span className="rounded border border-line px-2 py-1 tabular-nums text-[11px] text-faint">
                  Tue · 20:16 PST
                </span>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {data.wives.map((wife) => {
                  const statusColor = wife.status === "stable" ? "#12a26b" : wife.status === "attention" ? "#d98a00" : "#e5383b";
                  const trend = data.analytics.stability.map((point) => point[wife.id]);
                  return (
                    <Link
                      key={wife.id}
                      href="/dashboard/relationships"
                      className="group rounded-md border border-line bg-surface p-3 transition-colors hover:border-line-strong"
                    >
                      <div className="flex items-center justify-between">
                        <span className="tabular-nums text-[11px] text-faint">{wife.code}</span>
                        <span className="flex items-center gap-1 tabular-nums text-[11px]" style={{ color: statusColor }}>
                          <span className="size-1 rounded-full" style={{ background: statusColor }} />
                          <span className="capitalize">{wife.status}</span>
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-2.5">
                        <IdentityAvatar wife={wife} size={34} />
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium">{wife.name}</p>
                          <p className="truncate text-[11px] text-faint">{wife.activity}</p>
                        </div>
                        <Ring value={wife.health} size={36} stroke={2.5} color={statusColor}>
                          <span className="text-[11px] tabular-nums">{wife.health}</span>
                        </Ring>
                      </div>
                      <div className="mt-2">
                        <Sparkline values={trend} color={statusColor} height={22} />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between border-t border-line pt-1.5 tabular-nums text-[11px] text-faint">
                        <span>last {wife.lastInteractionMinutes}m</span>
                        <span>{wife.nextDate.label}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
                <div className="rounded-md border border-line bg-surface p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] text-faint">Relationship stability index</p>
                    <span className="tabular-nums text-[11px] text-green">+2.4 this week</span>
                  </div>
                  <div className="mt-1">
                    <LineChart
                      labels={data.analytics.stability.map((point) => point.label)}
                      series={series}
                      height={150}
                      domain={[50, 100]}
                      compact
                    />
                  </div>
                  <div className="mt-1 flex gap-4">
                    {series.map((item) => (
                      <span key={item.key} className="flex items-center gap-1 tabular-nums text-[11px] text-faint">
                        <span className="size-1.5 rounded-full" style={{ background: item.color }} />
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-md border border-line bg-surface p-3">
                  <p className="text-[12px] text-faint">Live operations</p>
                  <div className="mt-2 space-y-2">
                    {data.activity.slice(0, 4).map((event) => (
                      <div key={event.id} className="flex items-start gap-1.5">
                        <Circle
                          className={cn(
                            "mt-[3px] size-1.5 shrink-0 fill-current",
                            event.tone === "critical" ? "text-red" : event.tone === "warn" ? "text-amber" : "text-green",
                          )}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[11px] leading-tight text-ink/85">{event.title}</p>
                          <p className="truncate tabular-nums text-[11px] text-faint">{event.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                    <span className="tabular-nums text-[11px] text-faint">p50 latency</span>
                    <span className="text-[11px] tabular-nums text-green">286ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
