import { useNavigate, useSearchParams } from 'react-router';
import { Search } from 'lucide-react';
import { ROUTES, productSearchPath } from '@/constants/routes';
import { cx } from '@/utils/cx';

export function SearchForm({ className }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentQuery = searchParams.get('q') ?? '';

  function handleSubmit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('q').toString().trim();
    navigate(query ? productSearchPath(query) : ROUTES.products);
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cx('relative flex w-full', className)}>
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      {/* `key` resets the field when the URL's search term changes (e.g. back/forward navigation) */}
      <input
        key={currentQuery}
        id="site-search"
        name="q"
        type="search"
        defaultValue={currentQuery}
        placeholder="Search products, brands and stores"
        className="h-11 w-full rounded-md border border-line-strong bg-surface pr-12 pl-4 text-base text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none md:text-sm"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-soft hover:text-ink"
      >
        <Search className="size-4.5" aria-hidden="true" />
      </button>
    </form>
  );
}
