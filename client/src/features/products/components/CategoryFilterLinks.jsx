import { NavLink } from 'react-router';
import { CATEGORY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { cx } from '@/utils/cx';

const LINKS = [{ label: 'All', to: ROUTES.products }, ...CATEGORY_NAV];

// Horizontal list of category links used above product listings.
export function CategoryFilterLinks({ className }) {
  return (
    <nav aria-label="Filter by category" className={cx('-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0', className)}>
      <ul className="flex gap-2">
        {LINKS.map((link) => (
          <li key={link.to} className="shrink-0">
            <NavLink
              to={link.to}
              end
              className={({ isActive }) =>
                cx(
                  'inline-flex h-9 items-center rounded-md border px-3.5 text-sm transition-colors',
                  isActive ? 'border-ink bg-ink text-canvas' : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink',
                )
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
