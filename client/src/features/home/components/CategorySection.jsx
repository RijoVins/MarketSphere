import { CategoryTile } from '@/features/products/components/CategoryTile';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ROUTES } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getCategories } from '@/services/categoryService';

export function CategorySection() {
  const { data: categories } = useAsyncData(getCategories);

  return (
    <Container as="section" className="mt-20 lg:mt-28" aria-labelledby="categories-title">
      <SectionHeader id="categories-title" title="Shop by category" action={{ label: 'All categories', to: ROUTES.categories }} />
      {/* Scrolls sideways on small screens, five columns from lg */}
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0">
        {(categories ?? []).map((category) => (
          <li key={category.slug} className="w-40 shrink-0 snap-start sm:w-52 lg:w-auto">
            <CategoryTile category={category} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
