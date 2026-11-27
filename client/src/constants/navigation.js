import {
  Bell, Boxes, ClipboardList, LayoutDashboard, Package, PackagePlus, Receipt,
  ShieldCheck, Store, Tags, TicketPercent, Undo2, UserRound, Users, Warehouse,
} from 'lucide-react';
import { ROUTES, categoryPath } from './routes';

// Storefront category navigation (static for now; will come from the categories API later).
export const CATEGORY_NAV = [
  { label: 'Electronics', to: categoryPath('electronics') },
  { label: 'Fashion', to: categoryPath('fashion') },
  { label: 'Home', to: categoryPath('home') },
  { label: 'Lifestyle', to: categoryPath('lifestyle') },
  { label: 'Accessories', to: categoryPath('accessories') },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', to: ROUTES.products },
      { label: 'All categories', to: ROUTES.categories },
      ...CATEGORY_NAV.slice(0, 3),
    ],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Sign in', to: ROUTES.login },
      { label: 'Create account', to: ROUTES.register },
      { label: 'Orders', to: ROUTES.accountOrders },
      { label: 'Wishlist', to: ROUTES.wishlist },
      { label: 'Cart', to: ROUTES.cart },
    ],
  },
  {
    title: 'Sell',
    links: [
      { label: 'Sell on MarketSphere', to: ROUTES.sellerApply },
      { label: 'Seller dashboard', to: ROUTES.seller },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help centre', to: ROUTES.help },
      { label: 'About MarketSphere', to: ROUTES.about },
    ],
  },
];

export const CUSTOMER_NAV = [
  { label: 'Overview', to: ROUTES.account, icon: LayoutDashboard, end: true },
  { label: 'Orders', to: ROUTES.accountOrders, icon: Package },
  { label: 'Profile', to: ROUTES.accountProfile, icon: UserRound },
  { label: 'Notifications', to: ROUTES.accountNotifications, icon: Bell },
];

export const SELLER_NAV = [
  { label: 'Dashboard', to: ROUTES.seller, icon: LayoutDashboard, end: true },
  { label: 'Store profile', to: ROUTES.sellerStore, icon: Store },
  { label: 'Products', to: ROUTES.sellerProducts, icon: Boxes, end: true },
  { label: 'Add product', to: ROUTES.sellerNewProduct, icon: PackagePlus },
  { label: 'Orders', to: ROUTES.sellerOrders, icon: ClipboardList },
  { label: 'Inventory', to: ROUTES.sellerInventory, icon: Warehouse },
];

export const ADMIN_NAV = [
  { label: 'Dashboard', to: ROUTES.admin, icon: LayoutDashboard, end: true },
  { label: 'Users', to: ROUTES.adminUsers, icon: Users },
  { label: 'Sellers', to: ROUTES.adminSellers, icon: Store },
  { label: 'Categories', to: ROUTES.adminCategories, icon: Tags },
  { label: 'Product moderation', to: ROUTES.adminProducts, icon: ShieldCheck },
  { label: 'Orders', to: ROUTES.adminOrders, icon: Receipt },
  { label: 'Coupons', to: ROUTES.adminCoupons, icon: TicketPercent },
  { label: 'Return requests', to: ROUTES.adminReturns, icon: Undo2 },
];
