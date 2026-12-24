import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Command Center", href: "/dashboard" },
      { label: "Inference Engine", href: "/engine" },
      { label: "Relationship Intelligence", href: "/dashboard/relationships" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { label: "Context Isolation", href: "/#isolation" },
      { label: "Memory Vault", href: "/dashboard/memory" },
      { label: "Collision Prevention", href: "/#collision" },
      { label: "Emotional Layer", href: "/#emotional" },
    ],
  },
  {
    title: "Security",
    links: [
      { label: "Isolation Architecture", href: "/#security" },
      { label: "Safety Check", href: "/#collision" },
      { label: "Incident Center", href: "/dashboard/incidents" },
      { label: "Threat Model", href: "/#security" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Solo", href: "/pricing#monogamy" },
      { label: "Duo", href: "/pricing#dual" },
      { label: "Trio", href: "/pricing#triple" },
      { label: "Enterprise", href: "/pricing#enterprise" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="container-page">
        <div className="grid gap-12 py-14 lg:grid-cols-[1fr_2fr] lg:py-16">
          <div>
            <Logo className="w-fit" />
            <p className="mt-4 max-w-[260px] text-[15px] leading-relaxed text-muted">
              Love is complicated. Infrastructure shouldn&apos;t be.
            </p>
            <p className="mt-6 flex items-center gap-2 text-[14px] text-muted">
              <span className="size-2 rounded-full bg-green" />
              All systems operational
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="text-[14px] font-medium">{column.title}</p>
                <ul className="mt-3 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block py-1 text-[14px] text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-6 text-[13px] text-faint sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-[680px] leading-relaxed">
            © 2026 3Wives AI, Inc. A demonstration environment with fictional profiles, conversations and calendars. No
            external messaging integrations, and no messages are sent.
          </p>
          <a href="mailto:sales@3wives.ai" className="shrink-0 transition-colors hover:text-ink">
            sales@3wives.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
