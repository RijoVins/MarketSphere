import { ShoppingBag } from 'lucide-react';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';

export default function CartPage() {
  return (
    <Container className="py-10 lg:py-14">
      <DocumentTitle title="Cart" />
      <h1 className="mb-10 text-3xl sm:text-4xl">Your cart</h1>
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        action={<Button to={ROUTES.products}>Continue shopping</Button>}
      >
        Adding items to the cart isn’t available yet. It will be built in the cart milestone, followed by a
        simulated checkout.
      </EmptyState>
    </Container>
  );
}
