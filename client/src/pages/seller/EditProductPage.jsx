import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function EditProductPage() {
  return (
    <PagePlaceholder
      title="Edit product"
      description="Update an existing product listing."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Same form as Add product, pre-filled',
        'Change history for price and stock',
      ]}
    />
  );
}
