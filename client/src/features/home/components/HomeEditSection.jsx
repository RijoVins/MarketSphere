import { useCallback } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { productPath } from '@/constants/routes';
import { homepageContent } from '@/data/homepage';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getProductsByIds } from '@/services/productService';
import { formatCurrency } from '@/utils/formatCurrency';

// Editorial band: one large photo next to a short, curated list of products.
export function HomeEditSection() {
  const { eyebrow, title, description, image, imageAlt, productIds, action } = homepageContent.homeEdit;
  const loadProducts = useCallback(() => getProductsByIds(productIds), [productIds]);
  const { data: products } = useAsyncData(loadProducts);

  return (
    <section className="mt-20 bg-surface py-14 lg:mt-28 lg:py-20" aria-labelledby="home-edit-title">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <img src={image} alt={imageAlt} loading="lazy" className="aspect-6/5 w-full bg-sunken object-cover lg:col-span-7" />

        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="home-edit-title" className="mt-3 text-3xl sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-ink-soft">{description}</p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {(products ?? []).map((product) => (
              <li key={product.id}>
                <Link to={productPath(product.id)} className="group flex items-center gap-4 py-3">
                  <img src={product.image} alt="" loading="lazy" className="size-16 shrink-0 bg-sunken object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium group-hover:underline group-hover:underline-offset-2">
                      {product.name}
                    </span>
                    <span className="block text-sm text-ink-muted">{product.seller?.name}</span>
                  </span>
                  <span className="text-sm font-medium tabular-nums">{formatCurrency(product.price)}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Button to={action.to} variant="secondary" className="mt-8">
            {action.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
