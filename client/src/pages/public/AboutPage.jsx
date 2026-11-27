import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Container } from '@/components/ui/Container';

const STATUS = [
  { area: 'Storefront browsing, categories and search', state: 'Working with sample data' },
  { area: 'Accounts and sign-in', state: 'Planned' },
  { area: 'Cart, wishlist and simulated checkout', state: 'Planned' },
  { area: 'Seller dashboard and inventory', state: 'Planned' },
  { area: 'Admin moderation tools', state: 'Planned' },
];

export default function AboutPage() {
  return (
    <Container className="py-10 lg:py-16">
      <DocumentTitle title="About" />
      <div className="max-w-2xl">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 text-4xl">About MarketSphere</h1>
        <div className="mt-6 space-y-4 text-lg text-ink-soft">
          <p>
            MarketSphere is a multi-vendor marketplace: customers browse and buy from many independent stores in one
            place, sellers run their own storefronts, and administrators look after the platform.
          </p>
          <p>
            It is being built step by step as a full-stack and DevOps learning project. The stores, products and prices
            you see are sample data, and checkout will be simulated — no real payments are ever taken.
          </p>
        </div>

        <h2 className="mt-14 text-2xl">What works today</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {STATUS.map((item) => (
            <div key={item.area} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <dt>{item.area}</dt>
              <dd className="text-sm text-ink-muted">{item.state}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}
