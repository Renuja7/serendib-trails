import { notFound } from 'next/navigation';
import { DestinationForm } from '@/components/admin/DestinationForm';
import type { DestinationRow } from '@/lib/repositories/mappers';
import { createClient } from '@/lib/supabase/server';

export default async function EditDestinationPage({ params }: { params: { slug: string } }) {
  const { data } = await createClient().from('destinations').select('*').eq('slug', params.slug).maybeSingle();
  if (!data) notFound();
  const row = data as DestinationRow;

  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-3xl text-forest">Edit {row.name}</h2>
      <div className="mt-8 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)] sm:p-8">
        <DestinationForm
          mode="edit"
          initial={{
            name: row.name,
            slug: row.slug,
            province: row.province,
            tagline: row.tagline,
            description: row.description,
            categories: (row.categories ?? []).join(', '),
            priceFrom: row.price_from ?? 0,
            bestTime: row.best_time ?? '',
            lat: row.lat,
            lng: row.lng,
          }}
        />
      </div>
    </div>
  );
}
