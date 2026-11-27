import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function CouponsPage() {
  return (
    <PagePlaceholder
      title="Coupons"
      description="Discount codes available at checkout."
      milestone="Coupons milestone"
      plannedFeatures={[
        'Create percentage and fixed-amount coupons',
        'Usage limits and expiry dates',
        'Usage reporting',
      ]}
    />
  );
}
