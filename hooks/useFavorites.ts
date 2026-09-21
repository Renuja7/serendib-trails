'use client';

import { useCallback, useEffect, useState } from 'react';
import { getLocalFavorites, setLocalFavorites } from '@/lib/storage';
import { isSupabaseConfigured } from '@/lib/supabase/config';

const EVENT = 'st:favorites-changed';

/**
 * Favourites live in localStorage so guests can use them instantly.
 * When Supabase is configured the change is also sent to /api/favorites
 * (which only succeeds for signed-in users).
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setFavorites(getLocalFavorites());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggle = useCallback((slug: string) => {
    const current = getLocalFavorites();
    const willFavorite = !current.includes(slug);
    const next = willFavorite ? [...current, slug] : current.filter((s) => s !== slug);
    setLocalFavorites(next);
    window.dispatchEvent(new Event(EVENT));

    if (isSupabaseConfigured) {
      fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, favorite: willFavorite }),
      }).catch(() => undefined);
    }
  }, []);

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  /** Replaces the device list (used by the dashboard to merge account favourites in). */
  const replaceAll = useCallback((slugs: string[]) => {
    setLocalFavorites(slugs);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { favorites, isFavorite, toggle, replaceAll };
}
