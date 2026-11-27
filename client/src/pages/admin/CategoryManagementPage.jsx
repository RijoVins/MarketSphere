import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function CategoryManagementPage() {
  return (
    <PagePlaceholder
      title="Categories"
      description="The department structure used across the storefront."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'Create, rename and reorder categories',
        'Category images and descriptions',
        'Sub-categories',
      ]}
    />
  );
}
