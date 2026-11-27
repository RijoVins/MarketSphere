import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function ReturnRequestsPage() {
  return (
    <PagePlaceholder
      title="Return requests"
      description="Returns raised by customers across all stores."
      milestone="Returns milestone"
      plannedFeatures={[
        'Queue of open requests',
        'Approve, reject or escalate',
        'Refund status (simulated)',
      ]}
    />
  );
}
