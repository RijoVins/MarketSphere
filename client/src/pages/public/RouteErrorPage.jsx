import { isRouteErrorResponse, useRouteError } from 'react-router';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

// Shown by the router when a page throws while rendering. The error is still logged
// to the console by React, so nothing is hidden during development.
export default function RouteErrorPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error?.message;

  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <DocumentTitle title="Something went wrong" />
      <p className="eyebrow">Unexpected error</p>
      <h1 className="mt-3 text-4xl">Something went wrong</h1>
      <p className="mt-3 text-ink-soft">This page failed to load. Try again, or head back to the homepage.</p>
      {import.meta.env.DEV && message && (
        <pre className="mt-6 overflow-x-auto rounded-md bg-sunken p-4 text-sm whitespace-pre-wrap">{message}</pre>
      )}
      <Button to={ROUTES.home} className="mt-8">
        Go to the homepage
      </Button>
    </div>
  );
}
