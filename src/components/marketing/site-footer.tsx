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
      { label: "Command center", href: "/dashboard" },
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
    <footer>
      <div className="frame pb-10 pt-14">
        <div className="grid gap-12 lg:grid-cols-2">
          <Logo className="h-fit w-fit" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="text-[15px] text-faint">{column.title}</p>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="inline-block py-1.5 text-[15px] transition-colors hover:text-faint">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-2 text-[14px] text-faint sm:flex-row sm:justify-between">
          <p>© 2026 3Wives</p>
          <p>A product demo with fictional people. No messages are ever sent.</p>
        </div>
      </div>
    </footer>
  );
}
