import { DashboardShell } from '@/components/layout/DashboardShell';
import { ADMIN_NAV } from '@/constants/navigation';

export default function AdminLayout() {
  return <DashboardShell areaLabel="Admin" navItems={ADMIN_NAV} tone="dark" />;
}
