import { createBrowserRouter } from 'react-router';

import AdminLayout from '@/layouts/AdminLayout';
import AuthLayout from '@/layouts/AuthLayout';
import CustomerLayout from '@/layouts/CustomerLayout';
import MainLayout from '@/layouts/MainLayout';
import RootLayout from '@/layouts/RootLayout';
import SellerLayout from '@/layouts/SellerLayout';

import AboutPage from '@/pages/public/AboutPage';
import CartPage from '@/pages/public/CartPage';
import CategoriesPage from '@/pages/public/CategoriesPage';
import CategoryPage from '@/pages/public/CategoryPage';
import HelpPage from '@/pages/public/HelpPage';
import HomePage from '@/pages/public/HomePage';
import LoginPage from '@/pages/public/LoginPage';
import NotFoundPage from '@/pages/public/NotFoundPage';
import ProductDetailsPage from '@/pages/public/ProductDetailsPage';
import ProductsPage from '@/pages/public/ProductsPage';
import RegisterPage from '@/pages/public/RegisterPage';
import RouteErrorPage from '@/pages/public/RouteErrorPage';
import WishlistPage from '@/pages/public/WishlistPage';

import CustomerDashboardPage from '@/pages/customer/CustomerDashboardPage';
import NotificationsPage from '@/pages/customer/NotificationsPage';
import OrderDetailsPage from '@/pages/customer/OrderDetailsPage';
import OrdersPage from '@/pages/customer/OrdersPage';
import ProfilePage from '@/pages/customer/ProfilePage';

import AddProductPage from '@/pages/seller/AddProductPage';
import EditProductPage from '@/pages/seller/EditProductPage';
import InventoryPage from '@/pages/seller/InventoryPage';
import SellerApplicationPage from '@/pages/seller/SellerApplicationPage';
import SellerDashboardPage from '@/pages/seller/SellerDashboardPage';
import SellerOrdersPage from '@/pages/seller/SellerOrdersPage';
import SellerProductsPage from '@/pages/seller/SellerProductsPage';
import StoreProfilePage from '@/pages/seller/StoreProfilePage';

import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import CategoryManagementPage from '@/pages/admin/CategoryManagementPage';
import CouponsPage from '@/pages/admin/CouponsPage';
import OrderManagementPage from '@/pages/admin/OrderManagementPage';
import ProductModerationPage from '@/pages/admin/ProductModerationPage';
import ReturnRequestsPage from '@/pages/admin/ReturnRequestsPage';
import SellerManagementPage from '@/pages/admin/SellerManagementPage';
import UserManagementPage from '@/pages/admin/UserManagementPage';

/*
 * Route tree. Each layout renders its child routes through <Outlet />.
 *
 *   RootLayout
 *   ├── MainLayout      storefront pages + /account (CustomerLayout)
 *   ├── AuthLayout      /login, /register
 *   ├── SellerLayout    /seller/*
 *   └── AdminLayout     /admin/*
 *
 * Access control (customer / seller / admin roles) is added in the authentication milestone.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'products', element: <ProductsPage /> },
          { path: 'products/:productId', element: <ProductDetailsPage /> },
          { path: 'categories', element: <CategoriesPage /> },
          { path: 'categories/:categorySlug', element: <CategoryPage /> },
          { path: 'cart', element: <CartPage /> },
          { path: 'wishlist', element: <WishlistPage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'help', element: <HelpPage /> },
          { path: 'sell', element: <SellerApplicationPage /> },
          {
            path: 'account',
            element: <CustomerLayout />,
            children: [
              { index: true, element: <CustomerDashboardPage /> },
              { path: 'orders', element: <OrdersPage /> },
              { path: 'orders/:orderId', element: <OrderDetailsPage /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'notifications', element: <NotificationsPage /> },
            ],
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
        ],
      },
      {
        path: 'seller',
        element: <SellerLayout />,
        children: [
          { index: true, element: <SellerDashboardPage /> },
          { path: 'store', element: <StoreProfilePage /> },
          { path: 'products', element: <SellerProductsPage /> },
          { path: 'products/new', element: <AddProductPage /> },
          { path: 'products/:productId/edit', element: <EditProductPage /> },
          { path: 'orders', element: <SellerOrdersPage /> },
          { path: 'inventory', element: <InventoryPage /> },
        ],
      },
      {
        path: 'admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboardPage /> },
          { path: 'users', element: <UserManagementPage /> },
          { path: 'sellers', element: <SellerManagementPage /> },
          { path: 'categories', element: <CategoryManagementPage /> },
          { path: 'products', element: <ProductModerationPage /> },
          { path: 'orders', element: <OrderManagementPage /> },
          { path: 'coupons', element: <CouponsPage /> },
          { path: 'returns', element: <ReturnRequestsPage /> },
        ],
      },
    ],
  },
]);
