import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Container } from '@/components/ui/Container';
import { categoryPath } from '@/constants/routes';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getCategories } from '@/services/categoryService';

// An index-style list (image, name, description) rather than another tile grid.
export default function CategoriesPage() {
  const { data: categories } = useAsyncData(getCategories);

  return (
    <Container className="py-10 lg:py-14">
      <DocumentTitle title="Categories" />
      <h1 className="text-3xl sm:text-4xl">Categories</h1>
      <p className="mt-3 max-w-xl text-ink-soft">Every product on MarketSphere belongs to one of these departments.</p>

      <ul className="mt-10 border-t border-ink">
        {(categories ?? []).map((category, index) => (
          <li key={category.slug} className="border-b border-line">
            <Link to={categoryPath(category.slug)} className="group grid grid-cols-[5rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-8">
              <span className="hidden font-display text-lg text-ink-muted sm:block">0{index + 1}</span>
              <img src={category.image} alt="" loading="lazy" className="aspect-4/3 w-full bg-sunken object-cover" />
              <span>
                <span className="block font-display text-2xl group-hover:underline group-hover:underline-offset-4 sm:text-3xl">{category.name}</span>
                <span className="mt-1 hidden text-ink-soft sm:block">{category.description}</span>
                <span className="mt-1 block text-sm text-ink-muted">{category.productCount} products</span>
              </span>
              <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
