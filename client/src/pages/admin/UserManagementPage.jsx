import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function UserManagementPage() {
  return (
    <PagePlaceholder
      title="Users"
      description="Every customer and seller account on the platform."
      milestone="Admin tools milestone"
      plannedFeatures={[
        'Search and filter accounts',
        'Change roles',
        'Suspend or reactivate accounts',
      ]}
    />
  );
}
