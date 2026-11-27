import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { cx } from '@/utils/cx';

export function Logo({ className }) {
  return (
    <Link
      to={ROUTES.home}
      className={cx('font-display text-2xl leading-none font-semibold tracking-tight text-ink', className)}
    >
      Market<span className="text-accent">Sphere</span>
    </Link>
  );
}
