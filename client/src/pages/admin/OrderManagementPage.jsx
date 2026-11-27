import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function OrderManagementPage() {
  return (
    <PagePlaceholder
      title="Orders"
      description="All orders across every store."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'Search by order number, customer or store',
        'Order status history',
        'Intervene in disputes',
      ]}
    />
  );
}
