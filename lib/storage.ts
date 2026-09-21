import type { Itinerary, SavedTrip } from '@/types';

const KEY_FAVORITES = 'st:favorites';
const KEY_TRIPS = 'st:trips';

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked - ignore */
  }
}

export function getLocalFavorites(): string[] {
  return read<string[]>(KEY_FAVORITES, []);
}

export function setLocalFavorites(slugs: string[]) {
  write(KEY_FAVORITES, slugs);
}

export function getLocalTrips(): SavedTrip[] {
  return read<SavedTrip[]>(KEY_TRIPS, []);
}

export function saveLocalTrip(itinerary: Itinerary): SavedTrip {
  const trips = getLocalTrips();
  const trip: SavedTrip = {
    id: `local-${Date.now()}`,
    title: itinerary.title,
    days: itinerary.days,
    budget: itinerary.budget,
    travellers: itinerary.travellers,
    interests: itinerary.interests,
    savedAt: new Date().toISOString(),
    source: 'local',
  };
  write(KEY_TRIPS, [trip, ...trips].slice(0, 20));
  return trip;
}

export function removeLocalTrip(id: string) {
  write(
    KEY_TRIPS,
    getLocalTrips().filter((t) => t.id !== id),
  );
}
