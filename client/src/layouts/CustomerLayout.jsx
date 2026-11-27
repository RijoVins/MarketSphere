import { Outlet } from 'react-router';
import { SideNav } from '@/components/navigation/SideNav';
import { Container } from '@/components/ui/Container';
import { CUSTOMER_NAV } from '@/constants/navigation';

// Account area: rendered inside MainLayout, adds the account section navigation.
export default function CustomerLayout() {
  return (
    <Container className="py-10 lg:py-14">
      <p className="eyebrow">Your account</p>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <SideNav items={CUSTOMER_NAV} label="Account navigation" className="-mx-3 border-b border-line pb-3 lg:mx-0 lg:border-b-0 lg:pb-0" />
        <div>
          <Outlet />
        </div>
      </div>
    </Container>
  );
}
