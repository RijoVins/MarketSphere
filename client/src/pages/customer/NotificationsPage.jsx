import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function NotificationsPage() {
  return (
    <PagePlaceholder
      title="Notifications"
      description="Updates about your orders, returns and account."
      milestone="Notifications milestone"
      plannedFeatures={[
        'Order and shipping updates',
        'Return request decisions',
        'Mark as read and notification preferences',
      ]}
    />
  );
}
