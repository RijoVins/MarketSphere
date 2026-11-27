import { StrictMode } from 'react';

// App-wide context providers live here. Today that is only StrictMode;
// later milestones add things like the Redux store or an auth provider,
// without main.jsx needing to change.
export function AppProviders({ children }) {
  return <StrictMode>{children}</StrictMode>;
}
