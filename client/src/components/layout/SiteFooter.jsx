import { Link } from 'react-router';
import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { FOOTER_COLUMNS } from '@/constants/navigation';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-sunken">
      <Container className="grid gap-10 py-14 md:grid-cols-6 lg:gap-8">
        <div className="md:col-span-6 lg:col-span-2 lg:pr-8">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-ink-soft">
            MarketSphere is a multi-vendor marketplace where independent stores sell electronics, fashion, home and
            everyday goods side by side, each from its own storefront.
          </p>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="md:col-span-3 lg:col-span-1">
            <h2 className="eyebrow font-sans">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-ink-soft hover:text-ink hover:underline hover:underline-offset-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-muted sm:flex-row sm:justify-between">
          <p>© {currentYear} MarketSphere</p>
          <p>A full-stack learning project. Stores, products and prices shown are sample data.</p>
        </Container>
      </div>
    </footer>
  );
}
