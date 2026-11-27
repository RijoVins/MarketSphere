import { Hammer } from 'lucide-react';
import { DocumentTitle } from './DocumentTitle';

/**
 * Stand-in content for routes that are planned but not built yet.
 * Each page file renders this until its milestone replaces it with the real UI,
 * so the route, layout and navigation are already in place.
 */
export function PagePlaceholder({ title, description, milestone, plannedFeatures = [] }) {
  return (
    <section className="max-w-3xl">
      <DocumentTitle title={title} />
      <p className="inline-flex items-center gap-2 rounded-sm bg-signal-soft px-2 py-1 text-xs font-semibold text-signal">
        <Hammer className="size-3.5" aria-hidden="true" />
        Not built yet · {milestone}
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-ink-soft">{description}</p>

      {plannedFeatures.length > 0 && (
        <div className="mt-10">
          <h2 className="eyebrow font-sans">Planned for this page</h2>
          <ol className="mt-3 divide-y divide-line border-y border-line">
            {plannedFeatures.map((feature, index) => (
              <li key={feature} className="flex gap-4 py-3 text-ink-soft">
                <span className="w-5 shrink-0 text-sm text-ink-muted tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                {feature}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
