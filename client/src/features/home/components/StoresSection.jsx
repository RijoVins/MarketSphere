import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getSellers } from '@/services/sellerService';

// Store pages don't exist yet, so these entries are informational rather than links.
export function StoresSection() {
  const { data: sellers } = useAsyncData(getSellers);

  return (
    <Container as="section" className="mt-20 lg:mt-28" aria-labelledby="stores-title">
      <SectionHeader id="stores-title" eyebrow="The sellers" title="Stores on MarketSphere" />
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {(sellers ?? []).map((seller) => (
          <li key={seller.id} className="flex items-start gap-4 border-b border-line py-5">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent-soft font-display text-xl text-accent"
            >
              {seller.name.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="font-medium">{seller.name}</p>
              <p className="text-sm text-ink-soft">{seller.specialty}</p>
              <p className="mt-1 text-xs text-ink-muted">
                {seller.productCount} {seller.productCount === 1 ? 'product' : 'products'} · Selling since {seller.joinedYear}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
