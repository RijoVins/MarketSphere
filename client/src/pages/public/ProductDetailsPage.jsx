import { useCallback } from 'react';
import { useParams } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { ProductRating } from '@/features/products/components/ProductRating';
import { StockStatus } from '@/features/products/components/StockStatus';
import { ROUTES, categoryPath } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getProductById, getRelatedProducts } from '@/services/productService';
import { formatCurrency } from '@/utils/formatCurrency';
import NotFoundPage from './NotFoundPage';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const loadProduct = useCallback(() => getProductById(productId), [productId]);
  const { data: product, isLoading } = useAsyncData(loadProduct);

  if (isLoading) return null;
  if (!product) return <NotFoundPage />;

  const { categoryName } = product;

  return (
    <Container className="py-8 lg:py-12">
      <DocumentTitle title={product.name} />
      <Breadcrumbs
        items={[
          { label: 'Home', to: ROUTES.home },
          { label: categoryName, to: categoryPath(product.category) },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <img src={product.image} alt={product.name} className="aspect-4/5 w-full bg-sunken object-cover" />
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <p className="text-sm text-ink-muted">Sold by {product.seller?.name}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <ProductRating rating={product.rating} />
          </div>
          <p className="mt-6 text-2xl font-medium tabular-nums">{formatCurrency(product.price)}</p>
          <div className="mt-2">
            <StockStatus status={product.stockStatus} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button size="lg" className="flex-1" disabled>
              Add to cart
            </Button>
            <Button size="lg" variant="secondary" className="flex-1" disabled>
              Save to wishlist
            </Button>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Cart and wishlist are switched on in their own milestones.</p>

          <div className="mt-10 border-t border-line pt-6">
            <h2 className="eyebrow font-sans">About this product</h2>
            <p className="mt-3 text-ink-soft">{product.description}</p>
          </div>

          <dl className="mt-8 grid grid-cols-[8rem_1fr] gap-y-3 border-t border-line pt-6 text-sm">
            <dt className="text-ink-muted">Brand</dt>
            <dd>{product.brand}</dd>
            <dt className="text-ink-muted">Category</dt>
            <dd>{categoryName}</dd>
            <dt className="text-ink-muted">Seller</dt>
            <dd>{product.seller?.name}</dd>
          </dl>
        </div>
      </div>

      <RelatedProducts product={product} />
    </Container>
  );
}

function RelatedProducts({ product }) {
  const loadRelated = useCallback(() => getRelatedProducts(product), [product]);
  const { data: relatedProducts, isLoading } = useAsyncData(loadRelated);

  return (
    <section className="mt-20" aria-labelledby="related-title">
      <SectionHeader id="related-title" title="More in this category" action={{ label: 'See all', to: categoryPath(product.category) }} />
      <ProductGrid products={relatedProducts} isLoading={isLoading} skeletonCount={4} />
    </section>
  );
}
