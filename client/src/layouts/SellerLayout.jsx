import { DashboardShell } from '@/components/layout/DashboardShell';
import { SELLER_NAV } from '@/constants/navigation';

export default function SellerLayout() {
  return <DashboardShell areaLabel="Seller" navItems={SELLER_NAV} tone="light" />;
}
