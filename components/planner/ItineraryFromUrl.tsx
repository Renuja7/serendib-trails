'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PageHeader } from '@/components/ui/PageHeader';
import { ItineraryView } from './ItineraryView';
import { SaveTripButton } from './SaveTripButton';
import { buttonStyles } from '@/components/ui/Button';
import { destinations } from '@/lib/data/destinations';
import { generateItinerary } from '@/lib/trip-generator';
import { plannerSchema } from '@/lib/validations';
import { INTERESTS } from '@/lib/constants';

/** Builds the itinerary from the link's ?days=&budget=... in the browser (static site, no server). */
export function ItineraryFromUrl() {
  const searchParams = useSearchParams();
  const parsed = plannerSchema.safeParse({
    days: Number(searchParams.get('days')),
    budget: searchParams.get('budget') ?? undefined,
    travellers: searchParams.get('travellers') ?? undefined,
    interests: (searchParams.get('interests') ?? '')
      .split(',')
      .filter((i) => (INTERESTS as readonly string[]).includes(i)),
  });

  if (!parsed.success) {
    return (
      <>
        <PageHeader title="We couldn’t read that itinerary" description="The link is missing some details. Answer the four questions again and we’ll rebuild it." />
        <section className="section-y bg-cream !pt-12">
          <div className="container-x">
            <Link href="/trip-planner" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
              Open the trip planner
            </Link>
          </div>
        </section>
      </>
    );
  }

  const itinerary = generateItinerary(parsed.data, destinations);

  return (
    <>
      <PageHeader eyebrow="Generated itinerary" title={itinerary.title} description={itinerary.summary} />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-start gap-4">
            <SaveTripButton itinerary={itinerary} />
            <Link href="/trip-planner" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
              Change my answers
            </Link>
          </div>
          <ItineraryView itinerary={itinerary} />
        </div>
      </section>
    </>
  );
}
