import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUSD(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Build a shareable link that regenerates the same itinerary. */
export function itineraryHref(trip: {
  days: number;
  budget: string;
  travellers: string;
  interests: string[];
}) {
  const query = new URLSearchParams({
    days: String(trip.days),
    budget: trip.budget,
    travellers: trip.travellers,
    interests: trip.interests.join(','),
  });
  return `/trip-planner/itinerary?${query.toString()}`;
}

/** Only allow same-site relative redirects (blocks open-redirect tricks like //evil.com). */
export function safeNext(value: string | null | undefined, fallback = '/dashboard') {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return fallback;
  return value;
}
