import { NextResponse } from 'next/server';
import { getDestinations } from '@/lib/repositories/destinations';
import { generateItinerary } from '@/lib/trip-generator';
import { plannerSchema } from '@/lib/validations';

/** POST /api/trip/generate  { days, budget, interests, travellers }  ->  { itinerary } */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send your trip details as JSON.' }, { status: 400 });
  }

  const parsed = plannerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid trip details.' }, { status: 400 });
  }

  const destinations = await getDestinations();
  const itinerary = generateItinerary(parsed.data, destinations);
  return NextResponse.json({ itinerary });
}
