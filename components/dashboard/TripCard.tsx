'use client';

import Link from 'next/link';
import { CalendarDays, Trash2, UploadCloud } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { BUDGET_LABELS, INTEREST_LABELS, TRAVELLER_LABELS } from '@/lib/constants';
import { formatDate, itineraryHref } from '@/lib/utils';
import type { SavedTrip } from '@/types';

export function TripCard({
  trip,
  canUpload,
  onDelete,
  onUpload,
}: {
  trip: SavedTrip;
  /** Show "Save to account" (device trips while signed in). */
  canUpload: boolean;
  onDelete: (trip: SavedTrip) => void;
  onUpload: (trip: SavedTrip) => void;
}) {
  return (
    <article className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl leading-snug text-forest">{trip.title}</h3>
        <span className="shrink-0 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-tea">
          {trip.source === 'account' ? 'In your account' : 'On this device'}
        </span>
      </div>

      <p className="mt-2 flex items-center gap-2 text-sm text-charcoal/70">
        <CalendarDays className="h-4 w-4 text-gold" aria-hidden />
        {trip.days} days · {BUDGET_LABELS[trip.budget].label} · {TRAVELLER_LABELS[trip.travellers]}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {trip.interests.map((i) => (
          <li key={i} className="rounded-full border border-forest/15 px-3 py-1 text-xs text-forest">
            {INTEREST_LABELS[i]}
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-charcoal/50">Saved {formatDate(trip.savedAt)}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href={itineraryHref(trip)} className={buttonStyles({ variant: 'primary', size: 'sm' })}>
          View itinerary
        </Link>
        {canUpload && (
          <button
            type="button"
            onClick={() => onUpload(trip)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            <UploadCloud className="h-4 w-4" aria-hidden /> Save to account
          </button>
        )}
        <button
          type="button"
          onClick={() => onDelete(trip)}
          aria-label={`Delete ${trip.title}`}
          className="ml-auto rounded-full p-2 text-charcoal/50 transition-colors hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
