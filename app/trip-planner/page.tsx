import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { Suspense } from 'react';
import { TripPlannerFromUrl } from '@/components/planner/TripPlannerFromUrl';

export const metadata: Metadata = {
  title: 'Trip Planner',
  description: 'Answer four quick questions and get a day-by-day Sri Lanka itinerary with a map and a cost estimate.',
};

export default function TripPlannerPage() {

  return (
    <>
      <PageHeader
        eyebrow="Trip planner"
        title="Your journey, planned in four steps"
        description="Tell us how long, how much, what you love and who’s coming. We’ll draw the route."
      />
      <section className="section-y bg-cream !pt-14">
        <div className="container-x">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-sand" />}>
            <TripPlannerFromUrl />
          </Suspense>
        </div>
      </section>
    </>
  );
}
