'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Input';
import { createClient } from '@/lib/supabase/client';
import { profileSchema } from '@/lib/validations';

type Values = z.infer<typeof profileSchema>;

export function ProfileForm({ userId, email, fullName }: { userId: string; email: string; fullName: string | null }) {
  const router = useRouter();
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(profileSchema), defaultValues: { fullName: fullName ?? '' } });

  const onSubmit = handleSubmit(async (values) => {
    setMessage(null);
    const supabase = createClient();
    // Only full_name is writable by users - the database blocks changes to `role`.
    const { error } = await supabase.from('profiles').update({ full_name: values.fullName }).eq('id', userId);
    if (error) {
      setMessage({ ok: false, text: 'Could not update your profile. Please try again.' });
      return;
    }
    await supabase.auth.updateUser({ data: { full_name: values.fullName } });
    setMessage({ ok: true, text: 'Profile updated.' });
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field label="Full name" htmlFor="profile-name" error={errors.fullName?.message}>
        <Input id="profile-name" autoComplete="name" {...register('fullName')} />
      </Field>
      <Field label="Email" htmlFor="profile-email">
        <Input id="profile-email" value={email} readOnly disabled />
      </Field>
      <div className="flex items-center gap-4">
        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </Button>
        {message && (
          <p role="status" className={message.ok ? 'text-sm text-tea' : 'text-sm text-red-700'}>
            {message.text}
          </p>
        )}
      </div>
    </form>
  );
}
