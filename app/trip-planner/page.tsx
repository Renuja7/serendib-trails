import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { TripPlanner } from '@/components/planner/TripPlanner';
import { INTERESTS, type InterestKey } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Trip Planner',
  description: 'Answer four quick questions and get a day-by-day Sri Lanka itinerary with a map and a cost estimate.',
};

export default function TripPlannerPage({ searchParams }: { searchParams: { interests?: string } }) {
  const defaultInterests = (searchParams.interests ?? '')
    .split(',')
    .filter((i): i is InterestKey => (INTERESTS as readonly string[]).includes(i));

  return (
    <>
      <PageHeader
        eyebrow="Trip planner"
        title="Your journey, planned in four steps"
        description="Tell us how long, how much, what you love and who’s coming. We’ll draw the route."
      />
      <section className="section-y bg-cream !pt-14">
        <div className="container-x">
          <TripPlanner defaultInterests={defaultInterests} />
        </div>
      </section>
    </>
  );
}
