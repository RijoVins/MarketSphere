import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function AddProductPage() {
  return (
    <PagePlaceholder
      title="Add product"
      description="Create a new product listing."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Name, description, category and brand',
        'Price and stock quantity',
        'Image upload',
        'Save as draft or submit for review',
      ]}
    />
  );
}
