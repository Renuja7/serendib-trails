import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { DestinationsBrowser } from '@/components/destinations/DestinationsBrowser';
import { getDestinations } from '@/lib/repositories/destinations';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Browse Sri Lanka’s top destinations by category and province, on a grid or an interactive map.',
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <>
      <PageHeader
        eyebrow="Destinations"
        title="Find your corner of Sri Lanka"
        description="Filter by category or province, sort by rating or price, and switch to the map to see how it all fits together."
      />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x">
          <DestinationsBrowser destinations={destinations} />
        </div>
      </section>
    </>
  );
}
