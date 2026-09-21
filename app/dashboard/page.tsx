import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import { getDestinations } from '@/lib/repositories/destinations';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { getCurrentUserWithRole } from '@/lib/supabase/roles';
import { createClient } from '@/lib/supabase/server';
import type { SavedTrip } from '@/types';

export const metadata: Metadata = { title: 'My trips', robots: { index: false } };
export const dynamic = 'force-dynamic';

interface TripRow {
  id: string;
  title: string;
  days: number;
  budget: SavedTrip['budget'];
  travellers: SavedTrip['travellers'];
  interests: SavedTrip['interests'];
  created_at: string;
}

export default async function DashboardPage() {
  const destinations = await getDestinations();

  // Demo mode: no accounts. The client component shows trips and favourites saved on this device.
  if (!isSupabaseConfigured) {
    return (
      <DashboardClient configured={false} user={null} accountTrips={[]} accountFavorites={[]} destinations={destinations} />
    );
  }

  const current = await getCurrentUserWithRole();
  if (!current) redirect('/login?next=/dashboard');

  const supabase = createClient();
  const [tripsResult, favoritesResult] = await Promise.all([
    supabase
      .from('trips')
      .select('id, title, days, budget, travellers, interests, created_at')
      .eq('user_id', current.user.id)
      .order('created_at', { ascending: false }),
    supabase.from('favorites').select('destination_slug').eq('user_id', current.user.id),
  ]);

  const accountTrips: SavedTrip[] = ((tripsResult.data ?? []) as TripRow[]).map((t) => ({
    id: t.id,
    title: t.title,
    days: t.days,
    budget: t.budget,
    travellers: t.travellers,
    interests: t.interests,
    savedAt: t.created_at,
    source: 'account',
  }));
  const accountFavorites = (favoritesResult.data ?? []).map((r) => r.destination_slug as string);

  return (
    <DashboardClient
      configured
      user={{
        id: current.user.id,
        email: current.user.email ?? '',
        fullName: current.fullName,
        role: current.role,
      }}
      accountTrips={accountTrips}
      accountFavorites={accountFavorites}
      destinations={destinations}
    />
  );
}
