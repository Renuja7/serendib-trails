'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';

export function FavoriteButton({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(slug);

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest shadow-md backdrop-blur',
        'transition hover:scale-105 hover:bg-white',
        className,
      )}
    >
      <Heart className={cn('h-5 w-5 transition-colors', active && 'fill-red-500 text-red-500')} />
    </button>
  );
}
