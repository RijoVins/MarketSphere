import { cx } from '@/utils/cx';
import { STOCK_LABELS } from '../stockStatus';

const DOT_COLORS = {
  in_stock: 'bg-accent',
  low_stock: 'bg-signal',
  out_of_stock: 'bg-ink-muted',
};

export function StockStatus({ status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
      <span className={cx('size-2 rounded-full', DOT_COLORS[status])} aria-hidden="true" />
      {STOCK_LABELS[status]}
    </span>
  );
}
