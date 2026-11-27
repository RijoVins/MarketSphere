import { Outlet, ScrollRestoration } from 'react-router';

// Wraps every route. ScrollRestoration scrolls to the top on navigation
// and restores the previous position when going back.
export default function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}
