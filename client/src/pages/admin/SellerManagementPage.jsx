import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function SellerManagementPage() {
  return (
    <PagePlaceholder
      title="Sellers"
      description="Seller applications and active stores."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'Review and approve seller applications',
        'Store status and performance',
        'Suspend a store',
      ]}
    />
  );
}
