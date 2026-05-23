import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CallToAction />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-ink/10">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Edit-in-place CMS for Next.js
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl">
          Make every text node, image, link, and section editable —{" "}
          <span className="text-ink-mid">without leaving the page.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Focus:CMS is a drop-in overlay for Next.js themes. Wire it into three
          components and your editors get a Squarespace-style in-place editor.
          No separate dashboard. No rebuild. No vendor lock-in.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/guide/"
            className="inline-flex items-center rounded-md bg-ink px-5 py-3 text-sm font-semibold text-parchment hover:bg-ink-soft"
          >
            Read the theme guide →
          </Link>
          <Link
            href="/migrate/"
            className="inline-flex items-center rounded-md border border-ink/20 px-5 py-3 text-sm font-semibold text-ink hover:bg-ink/5"
          >
            Migrate an existing site
          </Link>
          <a
            href="https://staging.style-aesthetics.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold text-ink-soft hover:text-ink"
          >
            See live demo ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      title: "Edit in place",
      body: "Click any text, image, link, or section on the live page. The editor wraps existing DOM with data-focus-cms-* markers post-hydration — display mode renders byte-for-byte identical HTML.",
      tag: "Zero visual diff",
    },
    {
      title: "Multi-key, fan-out save",
      body: "Page bodies, nav menus, site meta, and contact info all live in their own Supabase rows. Edits accumulate in a per-key store; the toolbar's Save fans them out to the right adapters.",
      tag: "One Save, all surfaces",
    },
    {
      title: "Theme-agnostic",
      body: "Themes opt in by following a seven-rule contract. Works for fully-structured React themes, raw HTML pages ported from Squarespace, and everything in between.",
      tag: "Bring your own theme",
    },
  ];
  return (
    <section className="border-b border-ink/10 bg-parchment/40">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-10 text-sm font-semibold uppercase tracking-[0.2em] text-ink-mid">
          Why Focus:CMS
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-lg border border-ink/10 bg-parchment p-6 shadow-sm"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                {it.tag}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section>
      <div className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Ready to wire it in?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-ink-soft">
          The theme guide walks through the seven-rule integration contract,
          with copy-pasteable examples for the common cases. Migrating an
          existing site? Pick your stack and follow the recipe.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/guide/"
            className="inline-flex items-center rounded-md bg-ink px-5 py-3 text-sm font-semibold text-parchment hover:bg-ink-soft"
          >
            Theme guide
          </Link>
          <Link
            href="/migrate/"
            className="inline-flex items-center rounded-md border border-ink/20 px-5 py-3 text-sm font-semibold text-ink hover:bg-ink/5"
          >
            Migration recipes
          </Link>
        </div>
      </div>
    </section>
  );
}
