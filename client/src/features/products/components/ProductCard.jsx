import { Link } from 'react-router';
import { productPath } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatCurrency';
import { cx } from '@/utils/cx';
import { ProductRating } from './ProductRating';
import { STOCK_LABELS } from '../stockStatus';

export function ProductCard({ product }) {
  const isSoldOut = product.stockStatus === 'out_of_stock';
  const showStockTag = product.stockStatus !== 'in_stock';

  return (
    <article className="group relative flex w-full flex-col">
      <div className="relative aspect-4/5 overflow-hidden bg-sunken">
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className={cx(
            'size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]',
            isSoldOut && 'opacity-60',
          )}
        />
        {showStockTag && (
          <span
            className={cx(
              'absolute top-2 left-2 rounded-sm px-2 py-0.5 text-xs font-medium',
              isSoldOut ? 'bg-ink text-canvas' : 'bg-canvas text-signal',
            )}
          >
            {STOCK_LABELS[product.stockStatus]}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs text-ink-muted">{product.seller?.name}</p>
        <h3 className="mt-0.5 font-sans text-[0.9375rem] leading-snug font-medium tracking-normal">
          {/* The ::after overlay stretches this link over the whole card */}
          <Link to={productPath(product.id)} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-2">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1.5">
          <span className="font-medium tabular-nums">{formatCurrency(product.price)}</span>
          <ProductRating rating={product.rating} showCount={false} />
        </div>
      </div>
    </article>
  );
}
