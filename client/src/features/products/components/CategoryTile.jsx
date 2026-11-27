import { Link } from 'react-router';
import { categoryPath } from '@/constants/routes';

export function CategoryTile({ category }) {
  return (
    <Link to={categoryPath(category.slug)} className="group block">
      <div className="aspect-4/5 overflow-hidden bg-sunken">
        <img
          src={category.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <span className="font-display text-xl group-hover:underline group-hover:underline-offset-4">{category.name}</span>
        <span className="text-xs text-ink-muted tabular-nums">{category.productCount} items</span>
      </div>
    </Link>
  );
}
