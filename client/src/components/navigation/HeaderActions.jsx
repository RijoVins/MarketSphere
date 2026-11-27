import { Link } from 'react-router';
import { Heart, ShoppingBag, UserRound } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { cx } from '@/utils/cx';

const ACTIONS = [
  { label: 'Sign in', to: ROUTES.login, icon: UserRound, hideOnMobile: true },
  { label: 'Wishlist', to: ROUTES.wishlist, icon: Heart },
  { label: 'Cart', to: ROUTES.cart, icon: ShoppingBag },
];

// Labels appear next to the icons on large screens; below that, icons only (with accessible names).
export function HeaderActions({ className }) {
  return (
    <ul className={cx('flex items-center gap-1 lg:gap-5', className)}>
      {ACTIONS.map(({ label, to, icon: Icon, hideOnMobile }) => (
        <li key={to} className={hideOnMobile ? 'hidden sm:block' : undefined}>
          <Link
            to={to}
            className="flex size-10 items-center justify-center gap-2 rounded-md text-ink hover:bg-sunken lg:size-auto lg:px-0 lg:hover:bg-transparent lg:hover:text-accent"
          >
            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only text-sm lg:not-sr-only">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
