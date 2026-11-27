import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { Container } from '@/components/ui/Container';

// Public page (storefront layout) — the rest of the seller area uses SellerLayout.

export default function SellerApplicationPage() {
  return (
    <Container className="py-10 lg:py-14">
      <PagePlaceholder
        title="Sell on MarketSphere"
        description="Apply to open a store and start selling to MarketSphere customers."
        milestone="Seller onboarding milestone"
        plannedFeatures={[
          'Application form: store name, contact and what you sell',
          'Agreement to marketplace seller policies',
          'Application status after submission',
        ]}
      />
    </Container>
  );
}
