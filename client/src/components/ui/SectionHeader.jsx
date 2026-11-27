import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

// Heading row used at the top of homepage and listing sections:
// a thin rule, optional eyebrow, the title and an optional "view all" link.
export function SectionHeader({ eyebrow, title, action, id }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-t border-ink pt-4 sm:mb-8">
      <div>
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h2 id={id} className="text-2xl sm:text-3xl">
          {title}
        </h2>
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink hover:text-accent"
        >
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
