import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { CategoryNav } from '@/components/navigation/CategoryNav';
import { HeaderActions } from '@/components/navigation/HeaderActions';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { SearchForm } from '@/components/navigation/SearchForm';

/*
 * Layout by screen size:
 *   < md   menu button · logo · icon actions, with full-width search on its own row
 *   md–lg  menu button · logo · search · icon actions
 *   ≥ lg   logo · search · labelled actions, plus a category bar underneath
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex h-16 items-center gap-3 sm:gap-5 lg:h-18 lg:gap-10">
        <MobileMenu className="lg:hidden" />
        <Logo />
        <SearchForm className="hidden max-w-xl flex-1 md:flex" />
        <HeaderActions className="ml-auto" />
      </Container>

      <Container className="pb-3 md:hidden">
        <SearchForm />
      </Container>

      <div className="hidden border-t border-line lg:block">
        <Container>
          <CategoryNav />
        </Container>
      </div>
    </header>
  );
}
