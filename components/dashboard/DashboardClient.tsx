'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, Heart, Shield } from 'lucide-react';
import { DestinationCard } from '@/components/destinations/DestinationCard';
import { buttonStyles } from '@/components/ui/Button';
import { useFavorites } from '@/hooks/useFavorites';
import { getLocalFavorites, getLocalTrips, removeLocalTrip } from '@/lib/storage';
import type { Destination, SavedTrip, UserRole } from '@/types';
import { ProfileForm } from './ProfileForm';
import { TripCard } from './TripCard';

interface DashboardUser {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRole;
}

interface Props {
  configured: boolean;
  user: DashboardUser | null;
  accountTrips: SavedTrip[];
  accountFavorites: string[];
  destinations: Destination[];
}

const ROLE_LABEL: Record<UserRole, string> = {
  TRAVELLER: 'Traveller',
  CONTENT_EDITOR: 'Content editor',
  ADMIN: 'Admin',
};

export function DashboardClient({ configured, user, accountTrips: initialTrips, accountFavorites, destinations }: Props) {
  const { favorites, replaceAll } = useFavorites();
  const [accountTrips, setAccountTrips] = useState<SavedTrip[]>(initialTrips);
  const [localTrips, setLocalTrips] = useState<SavedTrip[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => setLocalTrips(getLocalTrips()), []);

  // Merge favourites saved in the account with the ones on this device.
  useEffect(() => {
    if (!user) return;
    const local = getLocalFavorites();
    const merged = Array.from(new Set([...accountFavorites, ...local]));
    if (merged.length !== local.length) replaceAll(merged);
    local
      .filter((slug) => !accountFavorites.includes(slug))
      .forEach((slug) => {
        fetch('/api/favorites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug, favorite: true }),
        }).catch(() => undefined);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, accountFavorites]);

  async function deleteTrip(trip: SavedTrip) {
    setNotice(null);
    if (trip.source === 'local') {
      removeLocalTrip(trip.id);
      setLocalTrips(getLocalTrips());
      return;
    }
    const res = await fetch(`/api/trips?id=${encodeURIComponent(trip.id)}`, { method: 'DELETE' });
    if (res.ok) setAccountTrips((list) => list.filter((t) => t.id !== trip.id));
    else setNotice('Could not delete that trip. Please try again.');
  }

  async function uploadTrip(trip: SavedTrip) {
    setNotice(null);
    const res = await fetch('/api/trips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        days: trip.days,
        budget: trip.budget,
        travellers: trip.travellers,
        interests: trip.interests,
      }),
    });
    if (!res.ok) {
      setNotice('Could not save that trip to your account. Please try again.');
      return;
    }
    const json = (await res.json()) as { trip: SavedTrip };
    setAccountTrips((list) => [json.trip, ...list]);
    removeLocalTrip(trip.id);
    setLocalTrips(getLocalTrips());
  }

  const trips = [...accountTrips, ...localTrips];
  const favoriteDestinations = destinations.filter((d) => favorites.includes(d.slug));
  const firstName = user?.fullName?.split(' ')[0];
  const isStaffUser = user?.role === 'ADMIN' || user?.role === 'CONTENT_EDITOR';

  return (
    <>
      <header className="bg-forest pb-14 pt-36 text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <p className="mb-3 text-sm font-semibold text-gold">{user ? ROLE_LABEL[user.role] : 'Guest'}</p>
            <h1 className="font-display text-4xl sm:text-5xl">{firstName ? `Hello, ${firstName}` : 'My trips'}</h1>
            <p className="mt-4 max-w-xl text-lg text-cream/75">Your saved itineraries and favourite places, all in one spot.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/trip-planner" className={buttonStyles({ variant: 'gold', size: 'md' })}>
              <Compass className="h-4 w-4" aria-hidden /> Plan a new trip
            </Link>
            {isStaffUser && (
              <Link href="/admin" className={buttonStyles({ variant: 'outline-light', size: 'md' })}>
                <Shield className="h-4 w-4" aria-hidden /> Admin
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="bg-cream pb-20 pt-12">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          {!user && (
            <div className="rounded-3xl border border-gold/40 bg-sand p-6 text-charcoal/80">
              <p className="font-semibold text-forest">You are browsing as a guest</p>
              <p className="mt-1 text-sm leading-relaxed">
                {configured
                  ? 'Trips and favourites are saved on this device only. Sign in to keep them in your account.'
                  : 'Demo mode: trips and favourites are saved on this device only. Add Supabase keys to switch on accounts (see INSTRUCTIONS.txt).'}
              </p>
              {configured && (
                <Link href="/login?next=/dashboard" className={buttonStyles({ variant: 'primary', size: 'sm', className: 'mt-4' })}>
                  Sign in
                </Link>
              )}
            </div>
          )}

          <section aria-labelledby="trips-heading">
            <h2 id="trips-heading" className="font-display text-3xl text-forest">
              Saved trips
            </h2>
            {notice && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {notice}
              </p>
            )}
            {trips.length === 0 ? (
              <div className="mt-6 rounded-3xl bg-sand p-8 text-charcoal/70">
                <p>No saved trips yet. Build one with the planner and press “Save This Trip”.</p>
                <Link href="/trip-planner" className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-5' })}>
                  Open the trip planner
                </Link>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {trips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    canUpload={Boolean(user) && trip.source === 'local'}
                    onDelete={deleteTrip}
                    onUpload={uploadTrip}
                  />
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="favs-heading">
            <h2 id="favs-heading" className="font-display text-3xl text-forest">
              Favourite destinations
            </h2>
            {favoriteDestinations.length === 0 ? (
              <div className="mt-6 rounded-3xl bg-sand p-8 text-charcoal/70">
                <p className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-gold" aria-hidden /> Tap the heart on any destination to save it here.
                </p>
                <Link href="/destinations" className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-5' })}>
                  Browse destinations
                </Link>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {favoriteDestinations.map((d) => (
                  <DestinationCard key={d.slug} destination={d} />
                ))}
              </div>
            )}
          </section>

          {user && (
            <section aria-labelledby="profile-heading" className="max-w-xl">
              <h2 id="profile-heading" className="font-display text-3xl text-forest">
                Profile
              </h2>
              <div className="mt-6 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)] sm:p-8">
                <ProfileForm userId={user.id} email={user.email} fullName={user.fullName} />
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
