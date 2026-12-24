import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Host_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { DemoProvider } from "@/lib/store";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://3wives.ai"),
  title: {
    default: "3Wives: one assistant for every relationship you keep",
    template: "%s | 3Wives",
  },
  description:
    "3Wives remembers what each person told you, drafts replies in your voice, and catches double bookings before anyone else does.",
  applicationName: "3Wives AI",
  keywords: [
    "relationship orchestration",
    "conversational inference",
    "context isolation",
    "AI digital twin",
    "relationship infrastructure",
  ],
  openGraph: {
    title: "3Wives: one assistant for every relationship you keep",
    description:
      "3Wives remembers what each person told you, drafts replies in your voice, and catches double bookings before anyone else does.",
    siteName: "3Wives AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "3Wives: one assistant for every relationship you keep",
    description:
      "3Wives remembers what each person told you, drafts replies in your voice, and catches double bookings before anyone else does.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fcfcfc",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${hostGrotesk.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-ground text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ground"
        >
          Skip to content
        </a>
        <DemoProvider>{children}</DemoProvider>
        <Toaster
          theme="light"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#ffffff",
              border: "1px solid rgba(11,13,18,0.1)",
              boxShadow: "0 8px 24px -12px rgba(15,23,42,0.18)",
              color: "#0b0d12",
              borderRadius: "10px",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}
