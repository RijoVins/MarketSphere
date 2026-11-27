import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { Container } from '@/components/ui/Container';

export default function HelpPage() {
  return (
    <Container className="py-10 lg:py-14">
      <PagePlaceholder
        title="Help centre"
        description="Answers to common questions about orders, returns and selling on MarketSphere."
        milestone="Content pages"
        plannedFeatures={['Ordering and delivery questions', 'Returns and refunds policy', 'Guides for sellers', 'Contact form for support requests']}
      />
    </Container>
  );
}
