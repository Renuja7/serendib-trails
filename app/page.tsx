import { Hero } from '@/components/home/Hero';
import { ExperienceGrid } from '@/components/home/ExperienceGrid';
import { DestinationExplorer } from '@/components/home/DestinationExplorer';
import { PlannerTeaser } from '@/components/home/PlannerTeaser';
import { FeaturedDestinations } from '@/components/home/FeaturedDestinations';
import { StoriesSection } from '@/components/home/StoriesSection';
import { getDestinations } from '@/lib/repositories/destinations';

export const revalidate = 3600;

export default async function HomePage() {
  const destinations = await getDestinations();

  return (
    <>
      <Hero />
      <ExperienceGrid />
      <DestinationExplorer destinations={destinations} />
      <PlannerTeaser />
      <FeaturedDestinations destinations={destinations} />
      <StoriesSection />
    </>
  );
}
