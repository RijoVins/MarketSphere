import { Star } from 'lucide-react';

export function ProductRating({ rating, showCount = true }) {
  if (!rating) {
    return <span className="text-xs text-ink-muted">No reviews yet</span>;
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-soft">
      <Star className="size-3.5 fill-ink text-ink" aria-hidden="true" />
      <span className="sr-only">Rated</span>
      <span className="font-medium text-ink">{rating.average.toFixed(1)}</span>
      <span className="sr-only">out of 5</span>
      {showCount && <span>({rating.count} reviews)</span>}
    </span>
  );
}
