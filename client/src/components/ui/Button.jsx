import { Link } from 'react-router';
import { cx } from '@/utils/cx';

const VARIANTS = {
  primary: 'bg-accent text-canvas hover:bg-accent-hover disabled:bg-ink-muted',
  secondary: 'border border-ink text-ink hover:bg-ink hover:text-canvas disabled:border-line-strong disabled:text-ink-muted disabled:hover:bg-transparent',
  inverse: 'bg-canvas text-accent hover:bg-surface',
  quiet: 'text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink',
};

const SIZES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * One button component for actions and navigation.
 * Pass `to` to render a router link styled as a button; otherwise a <button> is rendered.
 */
export function Button({ to, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = cx(
    'inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed',
    VARIANTS[variant],
    variant !== 'quiet' && SIZES[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
