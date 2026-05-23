import type { MDXComponents } from "mdx/types";
import type { HTMLAttributes } from "react";

/**
 * Theme MDX content with the site's own typography utilities so the guide and
 * migration recipes look like first-class pages, not raw markdown.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props: HTMLAttributes<HTMLHeadingElement>) => (
      <h1 className="mt-10 mb-4 text-3xl font-semibold tracking-tight text-ink" {...props} />
    ),
    h2: (props: HTMLAttributes<HTMLHeadingElement>) => (
      <h2 className="mt-10 mb-3 text-2xl font-semibold tracking-tight text-ink" {...props} />
    ),
    h3: (props: HTMLAttributes<HTMLHeadingElement>) => (
      <h3 className="mt-8 mb-2 text-lg font-semibold text-ink" {...props} />
    ),
    p: (props: HTMLAttributes<HTMLParagraphElement>) => (
      <p className="my-3 text-[15px] leading-relaxed text-ink-soft" {...props} />
    ),
    ul: (props: HTMLAttributes<HTMLUListElement>) => (
      <ul className="my-3 ml-5 list-disc space-y-1 text-[15px] text-ink-soft" {...props} />
    ),
    ol: (props: HTMLAttributes<HTMLOListElement>) => (
      <ol className="my-3 ml-5 list-decimal space-y-1 text-[15px] text-ink-soft" {...props} />
    ),
    li: (props: HTMLAttributes<HTMLLIElement>) => (
      <li className="pl-1" {...props} />
    ),
    a: (props: HTMLAttributes<HTMLAnchorElement>) => (
      <a className="text-accent underline decoration-accent/40 hover:decoration-accent" {...props} />
    ),
    code: (props: HTMLAttributes<HTMLElement>) => (
      <code
        className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[13px] text-ink"
        {...props}
      />
    ),
    pre: (props: HTMLAttributes<HTMLPreElement>) => (
      <pre
        className="my-4 overflow-x-auto rounded-lg border border-ink/10 bg-ink-soft p-4 text-[13px] leading-relaxed text-parchment"
        {...props}
      />
    ),
    blockquote: (props: HTMLAttributes<HTMLQuoteElement>) => (
      <blockquote
        className="my-4 border-l-2 border-accent pl-4 italic text-ink-mid"
        {...props}
      />
    ),
    table: (props: HTMLAttributes<HTMLTableElement>) => (
      <div className="my-4 overflow-x-auto">
        <table className="w-full text-sm" {...props} />
      </div>
    ),
    th: (props: HTMLAttributes<HTMLTableCellElement>) => (
      <th
        className="border-b border-ink/15 px-3 py-2 text-left font-semibold text-ink"
        {...props}
      />
    ),
    td: (props: HTMLAttributes<HTMLTableCellElement>) => (
      <td className="border-b border-ink/10 px-3 py-2 align-top text-ink-soft" {...props} />
    ),
    hr: () => <hr className="my-8 border-ink/10" />,
    ...components,
  };
}
