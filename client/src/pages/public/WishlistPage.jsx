import { Heart } from 'lucide-react';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';

export default function WishlistPage() {
  return (
    <Container className="py-10 lg:py-14">
      <DocumentTitle title="Wishlist" />
      <h1 className="mb-10 text-3xl sm:text-4xl">Wishlist</h1>
      <EmptyState
        icon={Heart}
        title="Nothing saved yet"
        action={<Button to={ROUTES.products} variant="secondary">Browse products</Button>}
      >
        Saving products for later will be available once accounts and the wishlist feature are built.
      </EmptyState>
    </Container>
  );
}
