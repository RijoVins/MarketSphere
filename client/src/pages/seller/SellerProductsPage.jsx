import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function SellerProductsPage() {
  return (
    <PagePlaceholder
      title="Products"
      description="All products listed by your store."
      milestone="Seller tools milestone"
      plannedFeatures={[
        'Searchable product table',
        'Listing status: draft, pending review, live',
        'Edit and archive actions',
      ]}
    />
  );
}
