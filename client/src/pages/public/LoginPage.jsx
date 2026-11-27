import { Link } from 'react-router';
import { DocumentTitle } from '@/components/common/DocumentTitle';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { AuthNotice } from '@/features/auth/components/AuthNotice';
import { ROUTES } from '@/constants/routes';

export default function LoginPage() {
  return (
    <>
      <DocumentTitle title="Sign in" />
      <h1 className="text-3xl">Sign in</h1>
      <p className="mt-2 text-ink-soft">
        New to MarketSphere?{' '}
        <Link to={ROUTES.register} className="text-ink underline underline-offset-2">
          Create an account
        </Link>
      </p>

      <form className="mt-8 flex flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
        <TextField label="Email address" type="email" name="email" autoComplete="email" />
        <TextField label="Password" type="password" name="password" autoComplete="current-password" />
        <AuthNotice />
        <Button type="submit" size="lg" disabled>
          Sign in
        </Button>
      </form>
    </>
  );
}
