import type {
  Budget,
  Destination,
  InterestKey,
  Itinerary,
  ItineraryDay,
  PlannerInput,
} from '@/types';

/** Illustrative all-in daily cost per person in USD (excludes international flights). */
const DAILY_COST_PER_PERSON: Record<Budget, number> = { budget: 55, comfort: 130, luxury: 320 };

/** How many different places to visit for each trip length. */
const STOPS_FOR_DAYS: Record<number, number> = { 3: 3, 5: 5, 7: 6, 14: 8 };

const STAY_TYPE: Record<Budget, string> = {
  budget: 'Guesthouse or homestay',
  comfort: 'Boutique hotel',
  luxury: 'Luxury villa or resort',
};

function scoreDestination(d: Destination, input: PlannerInput): number {
  let score = 0.5;
  for (const interest of input.interests) score += d.interests[interest] ?? 0;
  // Remote places are only worth the travel time on longer trips.
  if (d.remote && input.days < 10) score -= 4;
  return score;
}

function orderedActivities(d: Destination, interests: InterestKey[]): string[] {
  const matches = d.thingsToDo.filter((t) => interests.includes(t.interest));
  const others = d.thingsToDo.filter((t) => !interests.includes(t.interest));
  return [...matches, ...others].map((t) => t.title);
}

function activitiesForDay(list: string[], indexAtStop: number): string[] {
  const start = indexAtStop === 0 ? 0 : 3 + (indexAtStop - 1) * 2;
  const size = indexAtStop === 0 ? 3 : 2;
  const slice = list.slice(start, start + size);
  return slice.length > 0 ? slice : ['Free day: relax, revisit a favourite spot or add a day trip'];
}

/**
 * Builds a day-by-day itinerary.
 * 1. Colombo is always the arrival point.
 * 2. The best-matching places for the chosen interests fill the remaining stops.
 * 3. Stops are ordered along the island circuit, and extra days go to the best matches.
 */
export function generateItinerary(input: PlannerInput, destinations: Destination[]): Itinerary {
  const sorted = [...destinations].sort((a, b) => a.routeOrder - b.routeOrder);
  const start = sorted.find((d) => d.slug === 'colombo') ?? sorted[0];
  const stopCount = Math.min(STOPS_FOR_DAYS[input.days] ?? input.days, sorted.length);

  const scored = sorted
    .filter((d) => d.slug !== start.slug)
    .map((d) => ({ d, score: scoreDestination(d, input) }))
    .sort((a, b) => b.score - a.score);

  const route = [start, ...scored.slice(0, stopCount - 1).map((s) => s.d)].sort(
    (a, b) => a.routeOrder - b.routeOrder,
  );

  const scoreOf = new Map<string, number>(scored.map((s) => [s.d.slug, s.score]));
  scoreOf.set(start.slug, 1);

  // Every stop gets one day; spare days go to the strongest matches first.
  const daysAt = new Map<string, number>(route.map((d) => [d.slug, 1]));
  const byScore = [...route].sort((a, b) => (scoreOf.get(b.slug) ?? 0) - (scoreOf.get(a.slug) ?? 0));
  let spare = input.days - route.length;
  for (let i = 0; spare > 0; i++, spare--) {
    const d = byScore[i % byScore.length];
    daysAt.set(d.slug, (daysAt.get(d.slug) ?? 1) + 1);
  }

  const plan: ItineraryDay[] = [];
  let dayNumber = 1;
  route.forEach((dest, stopIndex) => {
    const activities = orderedActivities(dest, input.interests);
    const total = daysAt.get(dest.slug) ?? 1;
    for (let k = 0; k < total; k++) {
      plan.push({
        day: dayNumber++,
        destinationSlug: dest.slug,
        destinationName: dest.name,
        title: dest.name,
        subtitle:
          k === 0
            ? stopIndex === 0
              ? 'Arrival and first impressions'
              : `Travel to ${dest.name}`
            : `More time in ${dest.name}`,
        activities: activitiesForDay(activities, k),
        stay: `${STAY_TYPE[input.budget]} in ${dest.name}`,
        isTransfer: k === 0 && stopIndex > 0,
      });
    }
  });

  const names = route.map((d) => d.name);
  return {
    title: `Your ${input.days}-Day Sri Lanka Journey`,
    summary: `A ${input.budget} ${input.travellers} trip through ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}.`,
    days: input.days,
    budget: input.budget,
    travellers: input.travellers,
    interests: input.interests,
    stops: route.map((d) => ({
      slug: d.slug,
      name: d.name,
      lat: d.lat,
      lng: d.lng,
      nights: daysAt.get(d.slug) ?? 1,
    })),
    plan,
    estimatedCostPerPerson: input.days * DAILY_COST_PER_PERSON[input.budget],
    notes: [
      'Costs are rough per-person estimates for the chosen budget and exclude international flights.',
      'Transfer days include time on the road or rail - allow extra time for the hill country.',
      'Check seasonal conditions for each region before you book.',
    ],
  };
}
