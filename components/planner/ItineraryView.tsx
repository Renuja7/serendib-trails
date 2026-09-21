import { Bed, Coins, Route } from 'lucide-react';
import { DestinationMap } from '@/components/destinations/DestinationMap';
import { BUDGET_LABELS, INTEREST_LABELS, TRAVELLER_LABELS } from '@/lib/constants';
import { cn, formatUSD } from '@/lib/utils';
import type { Itinerary } from '@/types';

export function ItineraryView({ itinerary, compact = false }: { itinerary: Itinerary; compact?: boolean }) {
  const markers = itinerary.stops.map((s, i) => ({ slug: s.slug, name: s.name, lat: s.lat, lng: s.lng, label: String(i + 1) }));

  return (
    <div>
      <div className="flex flex-wrap gap-2 text-xs font-medium">
        {[
          BUDGET_LABELS[itinerary.budget].label,
          TRAVELLER_LABELS[itinerary.travellers],
          ...itinerary.interests.map((i) => INTEREST_LABELS[i]),
        ].map((chip) => (
          <span key={chip} className="rounded-full bg-sand px-3 py-1 text-forest">
            {chip}
          </span>
        ))}
      </div>

      <p className="mt-4 text-charcoal/75">{itinerary.summary}</p>

      <div className={cn('mt-8 grid gap-8', !compact && 'lg:grid-cols-[1.2fr_1fr]')}>
        <ol className="relative space-y-6 border-l-2 border-gold/50 pl-8">
          {itinerary.plan.map((day) => (
            <li key={day.day} className="relative">
              <span className="absolute -left-[45px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream ring-4 ring-cream">
                {day.day}
              </span>
              <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_rgba(11,36,26,0.07)]">
                <p className="text-xs text-charcoal/55">Day {day.day}</p>
                <h3 className="font-display text-2xl text-forest">{day.title}</h3>
                <p className="text-sm text-gold-dark">{day.subtitle}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-charcoal/80">
                  {day.activities.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 border-t border-forest/10 pt-3 text-xs text-charcoal/60">
                  <Bed className="h-3.5 w-3.5" aria-hidden /> {day.stay}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {!compact && (
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="h-[380px] overflow-hidden rounded-3xl border border-forest/10">
              <DestinationMap markers={markers} route scrollWheelZoom />
            </div>
            <div className="rounded-3xl bg-forest p-6 text-cream">
              <p className="flex items-center gap-2 text-sm text-cream/70">
                <Coins className="h-4 w-4 text-gold" aria-hidden /> Estimated cost per person
              </p>
              <p className="mt-1 font-display text-4xl">{formatUSD(itinerary.estimatedCostPerPerson)}</p>
              <p className="mt-1 text-xs text-cream/60">Excluding international flights</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-cream/70">
                <Route className="h-4 w-4 text-gold" aria-hidden /> {itinerary.stops.length} stops · {itinerary.days} days
              </p>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-charcoal/60">
              {itinerary.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      {compact && (
        <p className="mt-6 text-sm text-charcoal/65">
          About <span className="font-semibold text-forest">{formatUSD(itinerary.estimatedCostPerPerson)}</span> per person, excluding flights.
        </p>
      )}
    </div>
  );
}
