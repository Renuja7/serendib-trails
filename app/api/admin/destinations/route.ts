import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { formValuesToColumns } from '@/lib/repositories/destination-input';
import { requireRole } from '@/lib/supabase/guard';
import { createClient } from '@/lib/supabase/server';
import { destinationFormSchema } from '@/lib/validations';

const DEFAULT_GRADIENT = 'linear-gradient(150deg,#0B241A 0%,#3A5A40 60%,#D4A856 100%)';

/** POST /api/admin/destinations - create a destination (ADMIN or CONTENT_EDITOR). */
export async function POST(request: Request) {
  const guard = await requireRole('staff');
  if (!guard.ok) return guard.response;

  const parsed = destinationFormSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid destination.' }, { status: 400 });
  }
  const values = parsed.data;

  const { error } = await createClient()
    .from('destinations')
    .insert({
      slug: values.slug,
      ...formValuesToColumns(values),
      rating: 4.5,
      image_url: `/images/destinations/${values.slug}.jpg`,
      gallery: [],
      gradient: DEFAULT_GRADIENT,
      things_to_do: [],
      tips: [],
      nearby: [],
      interests: {},
      route_order: 99,
      remote: false,
    });

  if (error) {
    const duplicate = error.code === '23505';
    return NextResponse.json(
      { error: duplicate ? 'A destination with that slug already exists.' : 'Could not create the destination.' },
      { status: duplicate ? 409 : 500 },
    );
  }

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true, slug: values.slug }, { status: 201 });
}
