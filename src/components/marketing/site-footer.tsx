import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/#product" },
      { label: "How it works", href: "/engine" },
      { label: "Security", href: "/#security" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Demo",
    links: [
      { label: "Today", href: "/dashboard" },
      { label: "Conversations", href: "/dashboard/conversations" },
      { label: "Memory", href: "/dashboard/memory" },
      { label: "Calendar", href: "/dashboard/calendar" },
      { label: "Gifts", href: "/dashboard/gifts" },
    ],
  },
  {
    title: "Plans",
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
    <footer className="frame pb-4 pt-24 md:pb-6 md:pt-[120px]">
      <div className="flex min-h-[400px] flex-col justify-between gap-16 rounded-xl bg-coal p-6 text-[14px] text-white md:p-9 lg:flex-row lg:items-end">
        <Logo className="text-[28px] max-lg:order-2" />
        <div>
          <div className="flex flex-wrap gap-x-14 gap-y-10">
            {COLUMNS.map((column) => (
              <div key={column.title} className="min-w-[104px]">
                <p>{column.title}</p>
                <ul className="mt-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="inline-block py-[3px] text-ash transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 text-ash">
            A product demo with fictional people. No messages are ever sent.
            <br />© 2026 3Wives
          </p>
        </div>
      </div>
    </footer>
  );
}
