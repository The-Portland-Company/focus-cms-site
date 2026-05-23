import Link from "next/link";

const recipes = [
  {
    slug: "nextjs",
    title: "Next.js",
    blurb: "App Router or Pages Router. Static export or SSR. The reference theme runs on Next 14 App Router with output: export.",
    label: "Reference stack",
  },
  {
    slug: "react",
    title: "React (Vite / CRA)",
    blurb: "Single-page React apps. Mount FocusCMSProvider in your root, wrap fields with the editable primitives, save through the Supabase adapter.",
    label: "30-minute migration",
  },
  {
    slug: "html",
    title: "Plain HTML / CSS",
    blurb: "Static HTML pages — typical Squarespace or Webflow exports. Wrap each page body in <EditableRawHtml> via a one-page Next.js shell.",
    label: "Most common",
  },
  {
    slug: "node",
    title: "Node / Express",
    blurb: "Server-rendered Express apps. Replace template render with an EditableRawHtml React island, or migrate page content into focus_cms_content.",
    label: "API-friendly",
  },
  {
    slug: "php",
    title: "PHP / Laravel / WordPress",
    blurb: "PHP-rendered pages. Inject the editor as a Next.js island on a subdomain, or migrate templates to a static Next export pointed at the same DB.",
    label: "Coexists with PHP",
  },
  {
    slug: "astro",
    title: "Astro",
    blurb: "Astro pages render to HTML at build time. Add a React island per editable surface; the rest of the page stays as plain HTML.",
    label: "Islands-friendly",
  },
];

export const metadata = {
  title: "Migration recipes",
  description: "Pick your stack and follow the minimum-effort path to a Focus:CMS-enabled site.",
};

export default function MigrateIndex() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Migrate</p>
      <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        Wire Focus:CMS into your existing site.
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
        Each recipe lists the minimum viable integration for that stack — the
        pieces you must add and the pieces you can defer. All recipes share the
        same data layer (Supabase content rows) and the same in-page editor
        chrome.
      </p>

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {recipes.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/migrate/${r.slug}/`}
              className="block rounded-lg border border-ink/10 bg-parchment p-6 transition hover:border-ink/30 hover:bg-parchment/80"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                {r.label}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-ink">{r.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{r.blurb}</p>
              <p className="mt-3 text-sm font-medium text-ink">Read the recipe →</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
