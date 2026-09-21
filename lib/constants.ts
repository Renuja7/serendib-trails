export const SITE = {
  name: 'Serendib Trails',
  tagline: 'Discover the Pearl of the Indian Ocean',
  description:
    'Plan your Sri Lanka journey with photography-led destination guides, an interactive map, live weather and a smart trip planner.',
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/trip-planner', label: 'Trip Planner' },
  { href: '/stories', label: 'Travel Stories' },
  { href: '/about', label: 'About' },
] as const;

export const INTERESTS = ['beaches', 'wildlife', 'heritage', 'hiking', 'food', 'wellness'] as const;
export const BUDGETS = ['budget', 'comfort', 'luxury'] as const;
export const TRAVELLER_TYPES = ['solo', 'couple', 'family', 'friends'] as const;
export const DURATIONS = [3, 5, 7, 14] as const;
export const USER_ROLES = ['TRAVELLER', 'CONTENT_EDITOR', 'ADMIN'] as const;

export type InterestKey = (typeof INTERESTS)[number];
export type Budget = (typeof BUDGETS)[number];
export type TravellerType = (typeof TRAVELLER_TYPES)[number];
export type Duration = (typeof DURATIONS)[number];
export type UserRole = (typeof USER_ROLES)[number];

export const INTEREST_LABELS: Record<InterestKey, string> = {
  beaches: 'Beaches',
  wildlife: 'Wildlife',
  heritage: 'Heritage',
  hiking: 'Hiking',
  food: 'Food',
  wellness: 'Wellness',
};

export const BUDGET_LABELS: Record<Budget, { label: string; hint: string }> = {
  budget: { label: 'Budget', hint: 'Guesthouses, local eateries, public transport' },
  comfort: { label: 'Comfort', hint: 'Boutique hotels, private transfers' },
  luxury: { label: 'Luxury', hint: 'Villas and resorts, private guides' },
};

export const TRAVELLER_LABELS: Record<TravellerType, string> = {
  solo: 'Solo',
  couple: 'Couple',
  family: 'Family',
  friends: 'Friends',
};
