import { NextResponse } from 'next/server';
import { z } from 'zod';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';

const bodySchema = z.object({
  slug: z.string().min(1).max(80),
  favorite: z.boolean(),
});

/** GET /api/favorites  ->  { favorites: string[] }  (the signed-in user's saved destinations) */
export async function GET() {
  if (!isSupabaseConfigured) return NextResponse.json({ error: 'Not configured.' }, { status: 503 });

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });

  const { data, error } = await supabase.from('favorites').select('destination_slug').eq('user_id', user.id);
  if (error) return NextResponse.json({ error: 'Could not load favourites.' }, { status: 500 });

  return NextResponse.json({ favorites: (data ?? []).map((r) => r.destination_slug as string) });
}

/** POST /api/favorites  { slug, favorite }  - adds or removes a favourite for the signed-in user. */
export async function POST(request: Request) {
  if (!isSupabaseConfigured) return NextResponse.json({ error: 'Not configured.' }, { status: 503 });

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });

  const { slug, favorite } = parsed.data;
  const { error } = favorite
    ? await supabase.from('favorites').upsert({ user_id: user.id, destination_slug: slug }, { onConflict: 'user_id,destination_slug' })
    : await supabase.from('favorites').delete().eq('user_id', user.id).eq('destination_slug', slug);

  if (error) return NextResponse.json({ error: 'Could not update favourites.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
