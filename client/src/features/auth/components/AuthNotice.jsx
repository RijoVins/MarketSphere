import { Info } from 'lucide-react';

// Shown on the auth forms until the authentication milestone connects them to the API.
export function AuthNotice() {
  return (
    <p className="flex gap-2 rounded-md bg-sunken p-3 text-sm text-ink-soft">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      Accounts aren’t connected yet. Sign-in and registration arrive with the authentication milestone.
    </p>
  );
}
