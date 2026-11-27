import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { ROUTES } from '@/constants/routes';
import { homepageContent } from '@/data/homepage';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getFeaturedProducts } from '@/services/productService';

export function FeaturedProductsSection() {
  const { data: products, isLoading } = useAsyncData(getFeaturedProducts);

  return (
    <Container as="section" className="mt-20 lg:mt-28" aria-labelledby="featured-title">
      <SectionHeader
        id="featured-title"
        eyebrow="Featured"
        title={homepageContent.featured.title}
        action={{ label: 'View all products', to: ROUTES.products }}
      />
      <ProductGrid products={products} isLoading={isLoading} />
    </Container>
  );
}
