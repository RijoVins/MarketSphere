import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <Container className="py-20 lg:py-28">
      <DocumentTitle title="Page not found" />
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl">We couldn’t find that page</h1>
      <p className="mt-3 max-w-md text-ink-soft">The link may be out of date, or the product may no longer be listed.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to={ROUTES.home}>Go to the homepage</Button>
        <Button to={ROUTES.products} variant="secondary">
          Browse products
        </Button>
      </div>
    </Container>
  );
}
