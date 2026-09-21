import type { Budget, InterestKey, TravellerType, UserRole } from '@/lib/constants';

export type { Budget, InterestKey, TravellerType, UserRole };

export interface ThingToDo {
  title: string;
  description: string;
  interest: InterestKey;
}

export interface Destination {
  slug: string;
  name: string;
  province: string;
  tagline: string;
  description: string;
  categories: string[];
  /** Baseline rating shown on cards (replace with an average of `reviews` later). */
  rating: number;
  /** Illustrative "from" price per person per day, USD. */
  priceFrom: number;
  bestTime: string;
  image: string;
  gallery: string[];
  /** CSS gradient used while a photo is missing or loading. */
  gradient: string;
  lat: number;
  lng: number;
  thingsToDo: ThingToDo[];
  tips: string[];
  nearby: string[];
  /** 0-3 weight per interest, used by the trip planner. */
  interests: Partial<Record<InterestKey, number>>;
  /** Position along the suggested island circuit (used to order stops). */
  routeOrder: number;
  remote?: boolean;
}

export interface Experience {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  gradient: string;
  destinations: string[];
  interest?: InterestKey;
}

export interface Story {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: number;
  date: string;
  author: string;
  image: string;
  gradient: string;
  body: string[];
}

export interface Hotel {
  id: string;
  name: string;
  destinationSlug: string;
  tier: Budget;
  pricePerNight: number;
  rating: number;
  image: string;
  gradient: string;
}

export interface PlannerInput {
  days: 3 | 5 | 7 | 14;
  budget: Budget;
  interests: InterestKey[];
  travellers: TravellerType;
}

export interface ItineraryStop {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  nights: number;
}

export interface ItineraryDay {
  day: number;
  destinationSlug: string;
  destinationName: string;
  title: string;
  subtitle: string;
  activities: string[];
  stay: string;
  isTransfer: boolean;
}

export interface Itinerary {
  title: string;
  summary: string;
  days: number;
  budget: Budget;
  travellers: TravellerType;
  interests: InterestKey[];
  stops: ItineraryStop[];
  plan: ItineraryDay[];
  estimatedCostPerPerson: number;
  notes: string[];
}

export interface SavedTrip {
  id: string;
  title: string;
  days: number;
  budget: Budget;
  travellers: TravellerType;
  interests: InterestKey[];
  savedAt: string;
  source: 'local' | 'account';
}

export interface WeatherDay {
  date: string;
  temp: number;
  main: string;
  description: string;
}

export interface WeatherData {
  source: 'live' | 'demo';
  current: {
    temp: number;
    feelsLike: number;
    main: string;
    description: string;
    humidity: number;
    /** km/h */
    wind: number;
  };
  forecast: WeatherDay[];
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  author: string;
}
