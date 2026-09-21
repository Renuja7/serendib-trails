'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Input';
import { googleAuthEnabled } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/client';
import { registerSchema } from '@/lib/validations';
import { GoogleButton } from './GoogleButton';

type Values = z.infer<typeof registerSchema>;

export function RegisterForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const { data, error: authError } = await createClient().auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    if (authError) {
      setError(authError.message || 'Could not create your account. Please try again.');
      return;
    }
    if (data.session) {
      // Email confirmation is switched off in Supabase: the user is already signed in.
      router.push(next);
      router.refresh();
    } else {
      setCheckEmail(true);
    }
  });

  if (checkEmail) {
    return (
      <div role="status" className="rounded-2xl bg-sand p-6 text-charcoal/80">
        <p className="font-display text-xl text-forest">Check your inbox</p>
        <p className="mt-2 text-sm leading-relaxed">
          We sent a confirmation link to your email. Open it to finish creating your account, then sign in.
        </p>
      </div>
    );
  }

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
        <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
          <Input id="fullName" autoComplete="name" {...register('fullName')} />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <Input id="password" type="password" autoComplete="new-password" {...register('password')} />
        </Field>
        <Field label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
          <Input id="confirmPassword" type="password" autoComplete="new-password" {...register('confirmPassword')} />
        </Field>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </div>
  );
}
