import { DocumentTitle } from '@/components/common/DocumentTitle';
import { CategorySection } from '@/features/home/components/CategorySection';
import { FeaturedProductsSection } from '@/features/home/components/FeaturedProductsSection';
import { HeroSection } from '@/features/home/components/HeroSection';
import { HomeEditSection } from '@/features/home/components/HomeEditSection';
import { NewArrivalsSection } from '@/features/home/components/NewArrivalsSection';
import { SellerInviteSection } from '@/features/home/components/SellerInviteSection';
import { StoresSection } from '@/features/home/components/StoresSection';

export default function HomePage() {
  return (
    <>
      <DocumentTitle />
      <HeroSection />
      <CategorySection />
      <FeaturedProductsSection />
      <HomeEditSection />
      <NewArrivalsSection />
      <StoresSection />
      <SellerInviteSection />
    </>
  );
}
