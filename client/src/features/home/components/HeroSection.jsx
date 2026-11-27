import { Link } from 'react-router';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { CATEGORY_NAV } from '@/constants/navigation';
import { homepageContent } from '@/data/homepage';

export function HeroSection() {
  const { eyebrow, title, description, image, imageAlt, primaryAction, secondaryAction } = homepageContent.hero;

  return (
    <section aria-labelledby="hero-title">
      <Container className="grid gap-8 pt-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="hero-title" className="mt-4 text-4xl sm:text-5xl xl:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-soft">{description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to={primaryAction.to} size="lg">
              {primaryAction.label}
            </Button>
            <Button to={secondaryAction.to} size="lg" variant="secondary">
              {secondaryAction.label}
            </Button>
          </div>

          <nav aria-label="Popular categories" className="mt-10 border-t border-line pt-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {CATEGORY_NAV.map((category) => (
                <li key={category.to}>
                  <Link to={category.to} className="text-ink-soft hover:text-ink hover:underline hover:underline-offset-4">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="-mx-4 sm:mx-0 lg:col-span-7">
          <img
            src={image}
            alt={imageAlt}
            fetchPriority="high"
            className="aspect-4/3 w-full bg-sunken object-cover lg:aspect-5/4"
          />
        </div>
      </Container>
    </section>
  );
}
