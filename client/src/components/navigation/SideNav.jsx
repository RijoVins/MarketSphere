import { NavLink } from 'react-router';
import { cx } from '@/utils/cx';

const TONES = {
  light: { idle: 'text-ink-soft hover:bg-sunken hover:text-ink', active: 'bg-sunken text-ink font-medium' },
  dark: { idle: 'text-canvas/70 hover:bg-canvas/10 hover:text-canvas', active: 'bg-canvas/10 text-canvas font-medium' },
};

// Section navigation: a scrollable row on small screens, a vertical list from lg up.
export function SideNav({ items, label, tone = 'light', className }) {
  const styles = TONES[tone];

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map(({ label: itemLabel, to, icon: Icon, end }) => (
          <li key={to} className="shrink-0">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cx('flex items-center gap-3 rounded-md px-3 py-2 text-sm whitespace-nowrap', isActive ? styles.active : styles.idle)
              }
            >
              {Icon && <Icon className="size-4" aria-hidden="true" />}
              {itemLabel}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
