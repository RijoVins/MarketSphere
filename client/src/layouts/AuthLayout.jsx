import { Link, Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { ROUTES } from '@/constants/routes';

// Focused layout for sign-in and registration: no storefront header, an image panel on large screens.
export default function AuthLayout() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden bg-sunken lg:block">
        <img src="/images/editorial/auth-showroom.jpg" alt="" className="absolute inset-0 size-full object-cover" />
        {/* Darkens only the bottom of the photo so the caption stays readable */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/70 to-transparent" />
        <p className="absolute right-10 bottom-10 left-10 max-w-md font-display text-3xl leading-tight text-canvas">
          One account for shopping, tracking orders and running your store.
        </p>
      </div>

      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to={ROUTES.home} className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to shop
          </Link>
        </div>
        <main id="main-content" className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
