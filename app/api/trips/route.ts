import { NextResponse } from 'next/server';
import { getDestinations } from '@/lib/repositories/destinations';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import { generateItinerary } from '@/lib/trip-generator';
import { plannerSchema } from '@/lib/validations';
import type { SavedTrip } from '@/types';

/** POST /api/trips  { days, budget, travellers, interests }  - saves a trip to the signed-in user's account. */
export async function POST(request: Request) {
  if (!isSupabaseConfigured) return NextResponse.json({ error: 'Not configured.' }, { status: 503 });

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });

  const parsed = plannerSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid trip.' }, { status: 400 });
  }

  // Rebuild the itinerary on the server so the stored plan cannot be tampered with.
  const itinerary = generateItinerary(parsed.data, await getDestinations());

  const { data, error } = await supabase
    .from('trips')
    .insert({
      user_id: user.id,
      title: itinerary.title,
      days: itinerary.days,
      budget: itinerary.budget,
      travellers: itinerary.travellers,
      interests: itinerary.interests,
      itinerary,
    })
    .select('id, created_at')
    .single();

  if (error || !data) return NextResponse.json({ error: 'Could not save your trip.' }, { status: 500 });

  const trip: SavedTrip = {
    id: data.id as string,
    title: itinerary.title,
    days: itinerary.days,
    budget: itinerary.budget,
    travellers: itinerary.travellers,
    interests: itinerary.interests,
    savedAt: data.created_at as string,
    source: 'account',
  };
  return NextResponse.json({ trip });
}

/** DELETE /api/trips?id=<uuid>  - removes one of the signed-in user's saved trips. */
export async function DELETE(request: Request) {
  if (!isSupabaseConfigured) return NextResponse.json({ error: 'Not configured.' }, { status: 503 });

  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing trip id.' }, { status: 400 });

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });

  const { error } = await supabase.from('trips').delete().eq('id', id).eq('user_id', user.id);
  if (error) return NextResponse.json({ error: 'Could not delete the trip.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
