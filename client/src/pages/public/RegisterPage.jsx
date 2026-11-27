import { Link } from 'react-router';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { AuthNotice } from '@/features/auth/components/AuthNotice';
import { ROUTES } from '@/constants/routes';

export default function RegisterPage() {
  return (
    <>
      <DocumentTitle title="Create account" />
      <h1 className="text-3xl">Create an account</h1>
      <p className="mt-2 text-ink-soft">
        Already have one?{' '}
        <Link to={ROUTES.login} className="text-ink underline underline-offset-2">
          Sign in
        </Link>
      </p>

      <form className="mt-8 flex flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
        <TextField label="Full name" name="name" autoComplete="name" />
        <TextField label="Email address" type="email" name="email" autoComplete="email" />
        <TextField label="Password" type="password" name="password" autoComplete="new-password" hint="At least 8 characters." />
        <AuthNotice />
        <Button type="submit" size="lg" disabled>
          Create account
        </Button>
      </form>
    </>
  );
}
