'use client';

import { useSearchParams } from 'next/navigation';
import { TripPlanner } from './TripPlanner';
import { INTERESTS, type InterestKey } from '@/lib/constants';

/** Reads ?interests=... in the browser (a static site has no server to read it). */
export function TripPlannerFromUrl() {
  const searchParams = useSearchParams();
  const defaultInterests = (searchParams.get('interests') ?? '')
    .split(',')
    .filter((i): i is InterestKey => (INTERESTS as readonly string[]).includes(i));

  return <TripPlanner key={defaultInterests.join(',')} defaultInterests={defaultInterests} />;
}
