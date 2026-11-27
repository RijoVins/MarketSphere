import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function OrderDetailsPage() {
  return (
    <PagePlaceholder
      title="Order details"
      description="Items, delivery progress and payment summary for a single order."
      milestone="Orders milestone"
      plannedFeatures={[
        'Items grouped by seller',
        'Tracking timeline for each shipment',
        'Request a return for eligible items',
      ]}
    />
  );
}
