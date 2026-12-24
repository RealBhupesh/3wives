"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Leave in-page links such as /#security to the browser.
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return <div className="animate-page-in">{children}</div>;
}
