import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/auth/AuthShell';
import { LoginForm } from '@/components/auth/LoginForm';
import { safeNext } from '@/lib/utils';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage({ searchParams }: { searchParams: { next?: string; error?: string } }) {
  const next = safeNext(searchParams.next);
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to keep your trips, favourites and reviews in one place."
      footer={
        <>
          New here?{' '}
          <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-forest underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm next={next} initialError={searchParams.error} />
    </AuthShell>
  );
}
