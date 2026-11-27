import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function CustomerDashboardPage() {
  return (
    <PagePlaceholder
      title="Account overview"
      description="A summary of your recent orders, saved items and account details."
      milestone="Customer accounts milestone"
      plannedFeatures={[
        'Most recent orders with their status',
        'Shortcuts to wishlist, addresses and profile',
        'Unread notifications',
      ]}
    />
  );
}
