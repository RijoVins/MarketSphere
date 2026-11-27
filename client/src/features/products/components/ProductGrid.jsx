import { ProductCard } from './ProductCard';

const GRID_CLASSES = 'grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4';

export function ProductGrid({ products, isLoading, skeletonCount = 8 }) {
  if (isLoading) {
    return (
      <div className={GRID_CLASSES} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <div key={index}>
            <div className="aspect-4/5 animate-pulse bg-sunken" />
            <div className="mt-3 h-3 w-1/3 bg-sunken" />
            <div className="mt-2 h-4 w-3/4 bg-sunken" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className={GRID_CLASSES}>
      {products.map((product) => (
        <li key={product.id} className="flex">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
