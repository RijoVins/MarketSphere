import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function AdminDashboardPage() {
  return (
    <PagePlaceholder
      title="Admin dashboard"
      description="Platform-wide activity at a glance."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'New users, sellers and orders',
        'Items waiting for moderation',
        'Open return requests',
      ]}
    />
  );
}
