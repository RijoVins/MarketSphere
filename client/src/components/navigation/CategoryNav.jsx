import { NavLink } from 'react-router';
import { CATEGORY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { cx } from '@/utils/cx';

const linkClasses = ({ isActive }) =>
  cx(
    'relative flex h-11 items-center text-sm transition-colors hover:text-ink',
    isActive ? 'text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent' : 'text-ink-soft',
  );

export function CategoryNav() {
  return (
    <nav aria-label="Categories" className="flex items-center justify-between">
      <ul className="flex items-center gap-8">
        <li>
          <NavLink to={ROUTES.products} end className={linkClasses}>
            All products
          </NavLink>
        </li>
        {CATEGORY_NAV.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} className={linkClasses}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <NavLink to={ROUTES.sellerApply} className={linkClasses}>
        Sell on MarketSphere
      </NavLink>
    </nav>
  );
}
