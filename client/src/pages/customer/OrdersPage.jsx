import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function OrdersPage() {
  return (
    <PagePlaceholder
      title="My orders"
      description="Every order you have placed, newest first."
      milestone="Orders milestone"
      plannedFeatures={[
        'Order list with date, total and status',
        'Filter by status (processing, shipped, delivered, returned)',
        'Link through to each order’s details',
      ]}
    />
  );
}
