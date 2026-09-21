import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/supabase/guard';
import { createClient } from '@/lib/supabase/server';

/** DELETE /api/admin/reviews/[id] - moderation: remove a review (ADMIN or CONTENT_EDITOR). */
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const guard = await requireRole('staff');
  if (!guard.ok) return guard.response;

  const { data, error } = await createClient().from('reviews').delete().eq('id', params.id).select('id');

  if (error) return NextResponse.json({ error: 'Could not delete the review.' }, { status: 500 });
  if (!data || data.length === 0) return NextResponse.json({ error: 'Review not found.' }, { status: 404 });

  revalidatePath('/admin');
  return NextResponse.json({ ok: true });
}
