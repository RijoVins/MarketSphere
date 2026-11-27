import { useCallback } from 'react';
import { useParams } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Container } from '@/components/ui/Container';
import { CategoryFilterLinks } from '@/features/products/components/CategoryFilterLinks';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { ROUTES } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getCategoryBySlug } from '@/services/categoryService';
import { getProducts } from '@/services/productService';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { categorySlug } = useParams();

  const loadCategory = useCallback(() => getCategoryBySlug(categorySlug), [categorySlug]);
  const loadProducts = useCallback(() => getProducts({ category: categorySlug }), [categorySlug]);
  const { data: category, isLoading: isCategoryLoading } = useAsyncData(loadCategory);
  const { data: products, isLoading: areProductsLoading } = useAsyncData(loadProducts);

  if (isCategoryLoading) return null;
  if (!category) return <NotFoundPage />;

  return (
    <>
      <DocumentTitle title={category.name} />
      <section className="border-b border-line bg-surface">
        <Container className="grid gap-6 py-8 sm:grid-cols-[1fr_auto] sm:items-end lg:py-12">
          <div>
            <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Categories', to: ROUTES.categories }, { label: category.name }]} />
            <h1 className="mt-4 text-4xl sm:text-5xl">{category.name}</h1>
            <p className="mt-3 max-w-xl text-ink-soft">{category.description}</p>
          </div>
          <img src={category.image} alt="" className="hidden aspect-4/3 w-64 object-cover sm:block lg:w-80" />
        </Container>
      </section>

      <Container className="py-10">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilterLinks />
          <p className="text-sm text-ink-muted">{category.productCount} products</p>
        </div>
        <ProductGrid products={products} isLoading={areProductsLoading} />
      </Container>
    </>
  );
}
