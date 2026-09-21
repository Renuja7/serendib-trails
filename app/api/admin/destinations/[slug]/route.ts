import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { formValuesToColumns } from '@/lib/repositories/destination-input';
import { requireRole } from '@/lib/supabase/guard';
import { createClient } from '@/lib/supabase/server';
import { destinationFormSchema } from '@/lib/validations';

/** PUT /api/admin/destinations/[slug] - edit a destination (ADMIN or CONTENT_EDITOR). */
export async function PUT(request: Request, { params }: { params: { slug: string } }) {
  const guard = await requireRole('staff');
  if (!guard.ok) return guard.response;

  const parsed = destinationFormSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid destination.' }, { status: 400 });
  }

  const { data, error } = await createClient()
    .from('destinations')
    .update(formValuesToColumns(parsed.data))
    .eq('slug', params.slug)
    .select('slug');

  if (error) return NextResponse.json({ error: 'Could not update the destination.' }, { status: 500 });
  if (!data || data.length === 0) return NextResponse.json({ error: 'Destination not found.' }, { status: 404 });

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}

/** DELETE /api/admin/destinations/[slug] - remove a destination (ADMIN only). */
export async function DELETE(_request: Request, { params }: { params: { slug: string } }) {
  const guard = await requireRole('admin');
  if (!guard.ok) return guard.response;

  const { data, error } = await createClient().from('destinations').delete().eq('slug', params.slug).select('slug');

  if (error) return NextResponse.json({ error: 'Could not delete the destination.' }, { status: 500 });
  if (!data || data.length === 0) return NextResponse.json({ error: 'Destination not found.' }, { status: 404 });

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
