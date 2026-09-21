import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { StarRating } from '@/components/ui/StarRating';
import { FavoriteButton } from './FavoriteButton';
import { formatUSD } from '@/lib/utils';
import type { Destination } from '@/types';

export function DestinationCard({ destination: d, priority = false }: { destination: Destination; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(11,36,26,0.08)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(11,36,26,0.16)]">
      <Link href={`/destinations/${d.slug}`} className="relative block aspect-[4/4.4] overflow-hidden" tabIndex={-1} aria-hidden>
        <SmartImage
          src={d.image}
          alt=""
          gradient={d.gradient}
          priority={priority}
          sizes="(min-width:1280px) 25vw, (min-width:768px) 40vw, 90vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-forest">
          {d.categories[0]}
        </span>
      </Link>

      <FavoriteButton slug={d.slug} name={d.name} className="absolute right-4 top-4 z-10" />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl text-forest">{d.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-charcoal/60">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {d.province}
            </p>
          </div>
          <StarRating value={d.rating} className="text-forest" />
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">{d.tagline}</p>

        <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
          <p className="text-sm text-charcoal/60">
            From <span className="font-semibold text-forest">{formatUSD(d.priceFrom)}</span> / day
          </p>
          <Link
            href={`/destinations/${d.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-forest after:absolute after:inset-0 after:content-['']"
          >
            Explore
            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
