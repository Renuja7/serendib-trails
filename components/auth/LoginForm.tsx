'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Input';
import { googleAuthEnabled } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/client';
import { loginSchema } from '@/lib/validations';
import { GoogleButton } from './GoogleButton';

type Values = z.infer<typeof loginSchema>;

export function LoginForm({ next, initialError }: { next: string; initialError?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(
    initialError === 'auth' ? 'That sign-in link is invalid or has expired. Please try again.' : null,
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const { error: authError } = await createClient().auth.signInWithPassword(values);
    if (authError) {
      setError(
        authError.message.toLowerCase().includes('not confirmed')
          ? 'Please confirm your email first - check your inbox for the link.'
          : 'Email or password is incorrect.',
      );
      return;
    }
    router.push(next);
    router.refresh();
  });

  return (
    <div className="space-y-6">
      {googleAuthEnabled && (
        <>
          <GoogleButton next={next} />
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-charcoal/40">
            <span className="h-px flex-1 bg-forest/10" />
            or
            <span className="h-px flex-1 bg-forest/10" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <Input id="password" type="password" autoComplete="current-password" {...register('password')} />
        </Field>

        <div className="text-right">
          <Link href="/forgot-password" className="text-sm font-medium text-forest underline">
            Forgot password?
          </Link>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </div>
  );
}
