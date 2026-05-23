import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Focus:CMS — edit-in-place CMS for Next.js themes",
    template: "%s · Focus:CMS",
  },
  description:
    "A drop-in edit-in-place overlay for Next.js themes. Wire it up in three components and every text, image, link, and section becomes editable — no rebuild, no separate dashboard.",
  metadataBase: new URL("https://focus-cms.pages.dev"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-ink/10 bg-parchment/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-parchment">
            <FocusMark />
          </span>
          Focus:CMS
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-ink-soft">
          <Link href="/guide/" className="hover:text-ink">Theme guide</Link>
          <Link href="/migrate/" className="hover:text-ink">Migrate</Link>
          <a
            href="https://github.com/The-Portland-Company/focus-cms"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-parchment/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-ink-mid md:flex-row md:items-center md:justify-between">
        <span>
          Focus:CMS is open source under MIT. Maintained by{" "}
          <a
            href="https://theportlandcompany.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft hover:text-ink"
          >
            The Portland Company
          </a>.
        </span>
        <span className="flex gap-4">
          <Link href="/guide/" className="hover:text-ink">Theme guide</Link>
          <Link href="/migrate/" className="hover:text-ink">Migrate</Link>
          <a
            href="https://github.com/The-Portland-Company/focus-cms"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
        </span>
      </div>
    </footer>
  );
}

function FocusMark() {
  return (
    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 8h8M8 12h5" />
    </svg>
  );
}
