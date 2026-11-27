import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function SellerOrdersPage() {
  return (
    <PagePlaceholder
      title="Orders"
      description="Orders placed with your store."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Orders filtered by status',
        'Mark items as shipped with tracking details',
        'Handle return requests',
      ]}
    />
  );
}
