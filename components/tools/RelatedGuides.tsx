import Link from 'next/link';

import { articles } from '@/data/articles';

/**
 * Links from a tool page to the guides that list it as related.
 * Renders nothing when there are none, so it is safe on every tool page.
 */
export default function RelatedGuides({ toolId }: { toolId: string }) {
  const matches = articles.filter((article) =>
    article.relatedToolIds.includes(toolId),
  );

  if (matches.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Related guides"
      className="mt-10 rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold text-foreground">
        Learn more in our guides
      </h2>

      <ul className="mt-3 space-y-3">
        {matches.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/guides/${article.slug}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {article.title}
            </Link>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {article.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
