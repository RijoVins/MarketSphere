import { useRef } from 'react';
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { CATEGORY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';

const MENU_SECTIONS = [
  {
    title: 'Shop',
    links: [{ label: 'All products', to: ROUTES.products }, ...CATEGORY_NAV, { label: 'All categories', to: ROUTES.categories }],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Sign in', to: ROUTES.login },
      { label: 'Create account', to: ROUTES.register },
      { label: 'Orders', to: ROUTES.accountOrders },
      { label: 'Wishlist', to: ROUTES.wishlist },
    ],
  },
  {
    title: 'Sell',
    links: [{ label: 'Sell on MarketSphere', to: ROUTES.sellerApply }],
  },
];

/*
 * Slide-in menu for small screens, built on the native <dialog> element.
 * showModal() gives us focus trapping, Escape-to-close and an inert page behind it for free.
 */
export function MobileMenu({ className }) {
  const dialogRef = useRef(null);

  const openMenu = () => dialogRef.current.showModal();
  const closeMenu = () => dialogRef.current.close();

  // A click on the dialog element itself (not its content) means the backdrop was clicked.
  function handleDialogClick(event) {
    if (event.target === dialogRef.current) closeMenu();
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Open menu"
        className="-ml-2 flex size-10 items-center justify-center rounded-md text-ink hover:bg-sunken"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleDialogClick}
        aria-label="Menu"
        className="m-0 h-dvh max-h-dvh w-[min(22rem,88vw)] max-w-none bg-canvas p-0 text-ink backdrop:bg-ink/40"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Logo className="text-xl" />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center rounded-md hover:bg-sunken"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Any link click closes the menu; the route change happens as normal. */}
        <nav aria-label="Mobile" onClick={(event) => event.target.closest('a') && closeMenu()} className="px-4 py-6">
          {MENU_SECTIONS.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="eyebrow font-sans">{section.title}</h2>
              <ul className="mt-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="block border-b border-line py-3 text-base">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </dialog>
    </div>
  );
}
