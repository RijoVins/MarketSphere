import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function ProductModerationPage() {
  return (
    <PagePlaceholder
      title="Product moderation"
      description="Listings submitted by sellers that need review."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'Queue of pending listings',
        'Approve or reject with a reason',
        'Reported products',
      ]}
    />
  );
}
