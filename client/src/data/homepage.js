import { ROUTES, categoryPath } from '@/constants/routes';

// Editorial content for the homepage. In a later milestone this could be managed
// from the admin dashboard; for now it is static.
export const homepageContent = {
  hero: {
    eyebrow: 'Independent stores, one marketplace',
    title: 'Well-made things from the people who sell them',
    description:
      'Browse electronics, clothing, furniture and everyday goods from independent stores. Each one runs its own storefront on MarketSphere.',
    image: '/images/editorial/hero-living-room.jpg',
    imageAlt: 'A sunlit living room with a tan leather sofa and dried grasses in a vase',
    primaryAction: { label: 'Browse the marketplace', to: ROUTES.products },
    secondaryAction: { label: 'Shop by category', to: ROUTES.categories },
  },

  featured: {
    title: 'Picked this week',
    productIds: [
      'studio-monitor-headphones',
      'suede-wingtip-brogue',
      'cedar-soy-candle',
      'everyday-daypack',
      'enamel-pendant-lamp',
      'leather-biker-jacket',
      'bookshelf-speaker-pair',
      'minimal-leather-watch',
    ],
  },

  homeEdit: {
    eyebrow: 'The home edit',
    title: 'A calmer living room, piece by piece',
    description:
      'Soft textures, warm wood and a few well-chosen objects. Pieces from Hollow Oak Home and Kiln & Wick.',
    image: '/images/editorial/home-edit.jpg',
    imageAlt: 'A living room with a low wooden table, pink armchairs and a woven wall hanging',
    productIds: ['velvet-three-seat-sofa', 'hand-woven-wool-rug', 'stoneware-bud-vase'],
    action: { label: 'Shop Home', to: categoryPath('home') },
  },

  sellerInvite: {
    eyebrow: 'Sell on MarketSphere',
    title: 'Open a store without building a website',
    description:
      'Apply as a seller, set up your storefront and manage products, inventory and orders from one dashboard.',
    image: '/images/editorial/independent-store.jpg',
    imageAlt: 'The inside of a small clothing shop with shelves of folded garments',
    steps: [
      { title: 'Apply', text: 'Tell us about your store and what you sell.' },
      { title: 'Set up', text: 'Add your store profile, policies and first products.' },
      { title: 'Sell', text: 'Receive orders and track them from your seller dashboard.' },
    ],
    action: { label: 'Start a seller application', to: ROUTES.sellerApply },
  },
};
