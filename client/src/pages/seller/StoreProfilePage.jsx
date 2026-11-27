import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function StoreProfilePage() {
  return (
    <PagePlaceholder
      title="Store profile"
      description="How your store appears to customers."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Store name, description and logo',
        'Shipping and returns policies',
        'Public store page preview',
      ]}
    />
  );
}
