import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function InventoryPage() {
  return (
    <PagePlaceholder
      title="Inventory"
      description="Stock levels across all of your products."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Stock quantity per product',
        'Low-stock warnings',
        'Bulk stock updates',
      ]}
    />
  );
}
