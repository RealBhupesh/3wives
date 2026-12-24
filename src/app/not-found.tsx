import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { ActionLink } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <main className="frame flex min-h-screen flex-col items-center justify-center py-16 text-center">
      <Logo />
      <p className="caps mt-14 text-faint">404</p>
      <h1 className="heading mt-4">This page doesn&apos;t exist</h1>
      <p className="lede mt-4 max-w-[400px]">The link may be old, or the address may have a typo.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ActionLink href="/dashboard">Open the demo</ActionLink>
        <ActionLink href="/" variant="outline">
          Back to the website
        </ActionLink>
      </div>
    </main>
  );
}
