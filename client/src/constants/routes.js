// Central list of URL paths. Import these instead of typing path strings in components,
// so a route can be renamed in one place.
export const ROUTES = {
  home: '/',
  products: '/products',
  categories: '/categories',
  cart: '/cart',
  wishlist: '/wishlist',
  login: '/login',
  register: '/register',
  about: '/about',
  help: '/help',

  account: '/account',
  accountOrders: '/account/orders',
  accountProfile: '/account/profile',
  accountNotifications: '/account/notifications',

  sellerApply: '/sell',
  seller: '/seller',
  sellerStore: '/seller/store',
  sellerProducts: '/seller/products',
  sellerNewProduct: '/seller/products/new',
  sellerOrders: '/seller/orders',
  sellerInventory: '/seller/inventory',

  admin: '/admin',
  adminUsers: '/admin/users',
  adminSellers: '/admin/sellers',
  adminCategories: '/admin/categories',
  adminProducts: '/admin/products',
  adminOrders: '/admin/orders',
  adminCoupons: '/admin/coupons',
  adminReturns: '/admin/returns',
};

export const productPath = (productId) => `/products/${productId}`;
export const categoryPath = (categorySlug) => `/categories/${categorySlug}`;
export const productSearchPath = (query) => `/products?q=${encodeURIComponent(query)}`;
export const orderPath = (orderId) => `/account/orders/${orderId}`;
export const sellerEditProductPath = (productId) => `/seller/products/${productId}/edit`;
