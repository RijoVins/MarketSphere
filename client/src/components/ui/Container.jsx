import { cx } from '@/utils/cx';

// Constrains content to the page width and applies the standard side gutters.
export function Container({ as: Element = 'div', className, children, ...props }) {
  return (
    <Element className={cx('mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8', className)} {...props}>
      {children}
    </Element>
  );
}
