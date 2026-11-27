import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductCard } from '@/features/products/components/ProductCard';
import { ROUTES } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getNewArrivals } from '@/services/productService';

// A sideways-scrolling row, so this section reads differently from the featured grid above.
export function NewArrivalsSection() {
  const { data: products } = useAsyncData(getNewArrivals);

  return (
    <Container as="section" className="mt-20 lg:mt-28" aria-labelledby="new-arrivals-title">
      <SectionHeader
        id="new-arrivals-title"
        eyebrow="Just listed"
        title="Recently added"
        action={{ label: 'Browse everything', to: ROUTES.products }}
      />
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:mx-0 lg:px-0">
        {(products ?? []).map((product) => (
          <li key={product.id} className="flex w-44 shrink-0 snap-start sm:w-56">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
