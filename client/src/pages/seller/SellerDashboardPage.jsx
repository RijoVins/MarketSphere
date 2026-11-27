import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function SellerDashboardPage() {
  return (
    <PagePlaceholder
      title="Seller dashboard"
      description="An overview of your store’s orders, stock and recent activity."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Orders that need action',
        'Products running low on stock',
        'Sales over the last 30 days',
      ]}
    />
  );
}
