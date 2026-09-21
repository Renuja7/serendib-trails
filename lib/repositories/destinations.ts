import { destinations as staticDestinations } from '@/lib/data/destinations';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createPublicClient } from '@/lib/supabase/public';
import type { Destination } from '@/types';
import { rowToDestination, type DestinationRow } from './mappers';

/**
 * Reads destinations from Supabase when it is configured and seeded,
 * otherwise falls back to the local sample data so the site always works.
 */
export async function getDestinations(): Promise<Destination[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await createPublicClient()
        .from('destinations')
        .select('*')
        .order('route_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return (data as DestinationRow[]).map(rowToDestination);
      }
    } catch {
      // fall through to local data
    }
  }
  return staticDestinations;
}

export async function getDestinationBySlug(slug: string): Promise<Destination | undefined> {
  const all = await getDestinations();
  return all.find((d) => d.slug === slug);
}
