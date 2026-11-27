import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { homepageContent } from '@/data/homepage';

export function SellerInviteSection() {
  const { eyebrow, title, description, image, imageAlt, steps, action } = homepageContent.sellerInvite;

  return (
    <section className="mt-20 bg-accent text-canvas lg:mt-28" aria-labelledby="seller-invite-title">
      <Container className="grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
        <img src={image} alt={imageAlt} loading="lazy" className="aspect-4/3 w-full object-cover" />

        <div>
          <p className="eyebrow text-canvas/70">{eyebrow}</p>
          <h2 id="seller-invite-title" className="mt-3 text-3xl text-canvas sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-canvas/80">{description}</p>

          <ol className="mt-8 grid gap-6 border-t border-canvas/20 pt-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-display text-sm text-canvas/60">0{index + 1}</span>
                <p className="mt-1 font-medium">{step.title}</p>
                <p className="mt-1 text-sm text-canvas/75">{step.text}</p>
              </li>
            ))}
          </ol>

          <Button to={action.to} variant="inverse" size="lg" className="mt-10">
            {action.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
