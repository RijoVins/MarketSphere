import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function ProfilePage() {
  return (
    <PagePlaceholder
      title="Profile"
      description="Your personal details and saved addresses."
      milestone="Customer accounts milestone"
      plannedFeatures={[
        'Edit name, email and password',
        'Manage delivery addresses',
        'Account deletion',
      ]}
    />
  );
}
