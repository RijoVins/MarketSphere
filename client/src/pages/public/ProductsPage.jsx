import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { SearchX } from 'lucide-react';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { CategoryFilterLinks } from '@/features/products/components/CategoryFilterLinks';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { ROUTES } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getProducts } from '@/services/productService';

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() ?? '';

  const loadProducts = useCallback(() => getProducts({ query }), [query]);
  const { data: products, isLoading } = useAsyncData(loadProducts);

  const title = query ? `Results for “${query}”` : 'All products';

  return (
    <Container className="py-10 lg:py-14">
      <DocumentTitle title={query ? `Search: ${query}` : 'All products'} />

      <div className="flex flex-col gap-2 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {products && (
          <p className="text-sm text-ink-muted" aria-live="polite">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        )}
      </div>

      <CategoryFilterLinks className="mt-4 mb-10" />

      {!isLoading && products.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No products match that search"
          action={<Button to={ROUTES.products} variant="secondary">Clear search</Button>}
        >
          Search looks at product names, brands and categories. Try a broader word such as “lamp” or “leather”.
        </EmptyState>
      ) : (
        <ProductGrid products={products} isLoading={isLoading} />
      )}

      <p className="mt-14 text-sm text-ink-muted">
        Filters, sorting and pagination will be added with the product catalog milestone.
      </p>
    </Container>
  );
}
