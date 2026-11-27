import { Link, Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { SideNav } from '@/components/navigation/SideNav';
import { ROUTES } from '@/constants/routes';
import { cx } from '@/utils/cx';

const TONES = {
  light: { aside: 'bg-surface border-line', logo: 'text-ink', label: 'bg-accent-soft text-accent', back: 'text-ink-soft hover:text-ink' },
  dark: { aside: 'bg-ink border-ink', logo: 'text-canvas', label: 'bg-canvas/10 text-canvas', back: 'text-canvas/70 hover:text-canvas' },
};

/**
 * Work-area layout shared by the seller and admin sections:
 * a sidebar (a horizontal tab strip on small screens) and the page content.
 */
export function DashboardShell({ areaLabel, navItems, tone = 'light' }) {
  const styles = TONES[tone];

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className={cx('flex flex-col border-b lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0', styles.aside)}>
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:h-18">
          <Link to={ROUTES.home} className={cx('font-display text-xl font-semibold', styles.logo)}>
            MarketSphere
          </Link>
          <span className={cx('rounded-sm px-2 py-0.5 text-xs font-semibold', styles.label)}>{areaLabel}</span>
        </div>

        <SideNav items={navItems} tone={tone} label={`${areaLabel} navigation`} className="px-2 pb-2 sm:px-4 lg:px-3" />

        <Link
          to={ROUTES.home}
          className={cx('mt-auto hidden items-center gap-2 px-6 py-5 text-sm lg:flex', styles.back)}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to marketplace
        </Link>
      </aside>

      <main id="main-content" className="px-4 py-10 sm:px-8 lg:px-14 lg:py-14">
        <Outlet />
      </main>
    </div>
  );
}
