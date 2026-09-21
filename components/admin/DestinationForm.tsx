'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, buttonStyles } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Input';
import { slugify } from '@/lib/utils';
import { destinationFormSchema, type DestinationFormValues } from '@/lib/validations';

const EMPTY: DestinationFormValues = {
  name: '',
  slug: '',
  province: '',
  tagline: '',
  description: '',
  categories: '',
  priceFrom: 60,
  bestTime: '',
  lat: 7.5,
  lng: 80.7,
};

export function DestinationForm({
  mode,
  initial,
}: {
  mode: 'create' | 'edit';
  initial?: DestinationFormValues;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DestinationFormValues>({
    resolver: zodResolver(destinationFormSchema),
    defaultValues: initial ?? EMPTY,
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const res = await fetch(mode === 'create' ? '/api/admin/destinations' : `/api/admin/destinations/${values.slug}`, {
      method: mode === 'create' ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json.error ?? 'Could not save the destination.');
      return;
    }
    router.push('/admin/destinations');
    router.refresh();
  });

  const nameField = register('name');
  const slugField = register('slug');

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="d-name" error={errors.name?.message}>
          <Input
            id="d-name"
            {...nameField}
            onChange={(e) => {
              nameField.onChange(e);
              // Suggest a slug from the name until the editor changes the slug themselves.
              if (mode === 'create' && !slugTouched) {
                setValue('slug', slugify(e.target.value), { shouldValidate: false });
              }
            }}
          />
        </Field>
        <Field label="URL slug" htmlFor="d-slug" error={errors.slug?.message}>
          <Input
            id="d-slug"
            readOnly={mode === 'edit'}
            {...slugField}
            onChange={(e) => {
              setSlugTouched(true);
              slugField.onChange(e);
            }}
          />
        </Field>
        <Field label="Province" htmlFor="d-province" error={errors.province?.message}>
          <Input id="d-province" {...register('province')} />
        </Field>
        <Field label="Best time to visit" htmlFor="d-best" error={errors.bestTime?.message}>
          <Input id="d-best" placeholder="e.g. December to April" {...register('bestTime')} />
        </Field>
      </div>

      <Field label="Tagline" htmlFor="d-tagline" error={errors.tagline?.message}>
        <Input id="d-tagline" {...register('tagline')} />
      </Field>
      <Field label="Description" htmlFor="d-desc" error={errors.description?.message}>
        <Textarea id="d-desc" rows={6} {...register('description')} />
      </Field>
      <Field label="Categories (comma separated)" htmlFor="d-cats" error={errors.categories?.message}>
        <Input id="d-cats" placeholder="Heritage, Nature" {...register('categories')} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Price from (USD / day)" htmlFor="d-price" error={errors.priceFrom?.message}>
          <Input id="d-price" type="number" min={0} {...register('priceFrom', { valueAsNumber: true })} />
        </Field>
        <Field label="Latitude" htmlFor="d-lat" error={errors.lat?.message}>
          <Input id="d-lat" type="number" step="any" {...register('lat', { valueAsNumber: true })} />
        </Field>
        <Field label="Longitude" htmlFor="d-lng" error={errors.lng?.message}>
          <Input id="d-lng" type="number" step="any" {...register('lng', { valueAsNumber: true })} />
        </Field>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : mode === 'create' ? 'Create destination' : 'Save changes'}
        </Button>
        <Link href="/admin/destinations" className={buttonStyles({ variant: 'ghost', size: 'lg' })}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
