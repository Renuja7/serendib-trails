import { NextResponse } from 'next/server';
import { getDestinationBySlug } from '@/lib/repositories/destinations';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createPublicClient } from '@/lib/supabase/public';
import { getCurrentUserWithRole } from '@/lib/supabase/roles';
import { createClient } from '@/lib/supabase/server';
import { reviewSchema } from '@/lib/validations';
import type { Review } from '@/types';

interface ReviewRow {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  author_name: string | null;
}

/** GET /api/reviews?slug=ella  ->  { reviews }   (empty list in demo mode) */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get('slug');
  if (!slug) return NextResponse.json({ error: 'Missing destination slug.' }, { status: 400 });
  if (!isSupabaseConfigured) return NextResponse.json({ reviews: [] as Review[] });

  const { data, error } = await createPublicClient()
    .from('reviews')
    .select('id, rating, comment, created_at, author_name')
    .eq('destination_slug', slug)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) return NextResponse.json({ reviews: [] as Review[] });

  const reviews: Review[] = (data as ReviewRow[]).map((r) => ({
    id: r.id,
    rating: r.rating,
    comment: r.comment,
    created_at: r.created_at,
    author: r.author_name || 'Traveller',
  }));
  return NextResponse.json({ reviews });
}

/** POST /api/reviews  { destinationSlug, rating, comment }  - signed-in users only, one review per destination. */
export async function POST(request: Request) {
  if (!isSupabaseConfigured) {
    return NextResponse.json({ error: 'Reviews need Supabase to be configured.' }, { status: 503 });
  }

  const current = await getCurrentUserWithRole();
  if (!current) return NextResponse.json({ error: 'Please sign in to post a review.' }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send your review as JSON.' }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid review.' }, { status: 400 });
  }

  const destination = await getDestinationBySlug(parsed.data.destinationSlug);
  if (!destination) return NextResponse.json({ error: 'Unknown destination.' }, { status: 404 });

  const supabase = createClient();
  const { error } = await supabase.from('reviews').upsert(
    {
      user_id: current.user.id,
      destination_slug: parsed.data.destinationSlug,
      author_name: current.fullName ?? 'Traveller',
      rating: parsed.data.rating,
      comment: parsed.data.comment,
    },
    { onConflict: 'user_id,destination_slug' },
  );

  if (error) return NextResponse.json({ error: 'Could not save your review. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
