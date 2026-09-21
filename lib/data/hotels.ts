import type { Budget, Hotel } from '@/types';

/**
 * SAMPLE stays. The names are fictional placeholders for layout and filtering.
 * Replace with real, licensed listings (or a `hotels` table in Supabase) before launch.
 */
const NAMES: Record<string, Record<Budget, string>> = {
  colombo: { budget: 'Pettah Corner Guesthouse', comfort: 'Galle Road Boutique Hotel', luxury: 'Harbour Crest Colombo' },
  jaffna: { budget: 'Palmyra Lane Homestay', comfort: 'Fort View Hotel', luxury: 'Northern Light Residence' },
  sigiriya: { budget: 'Rock Shadow Lodge', comfort: 'Water Garden Retreat', luxury: 'Jungle Canopy Villas' },
  kandy: { budget: 'Lakeside Backpackers', comfort: 'Hillcrest Heritage House', luxury: 'Sacred Hills Estate' },
  ella: { budget: 'Ridge Line Homestay', comfort: 'Tea Mist Retreat', luxury: 'Cloud Gap Estate Lodge' },
  yala: { budget: 'Scrub Edge Guesthouse', comfort: 'Lagoon Camp', luxury: 'Leopard Trail Safari Lodge' },
  mirissa: { budget: 'Palm Shade Hostel', comfort: 'Crescent Bay Rooms', luxury: 'Blue Horizon Beach Villas' },
  galle: { budget: 'Rampart Rooms', comfort: 'Old Dutch House Hotel', luxury: 'Fort Sea Suites' },
};

const PRICE: Record<Budget, number> = { budget: 35, comfort: 95, luxury: 240 };
const RATING: Record<Budget, number> = { budget: 4.2, comfort: 4.5, luxury: 4.8 };
const GRADIENT: Record<Budget, string> = {
  budget: 'linear-gradient(140deg,#3A5A40 0%,#7a8b6a 100%)',
  comfort: 'linear-gradient(140deg,#12372A 0%,#3A5A40 60%,#b7c98a 100%)',
  luxury: 'linear-gradient(140deg,#0B241A 0%,#3A5A40 50%,#D4A856 100%)',
};

export const hotels: Hotel[] = Object.entries(NAMES).flatMap(([destinationSlug, tiers]) =>
  (Object.keys(tiers) as Budget[]).map((tier) => ({
    id: `${destinationSlug}-${tier}`,
    name: tiers[tier],
    destinationSlug,
    tier,
    pricePerNight: PRICE[tier],
    rating: RATING[tier],
    image: `/images/stays/${destinationSlug}-${tier}.jpg`,
    gradient: GRADIENT[tier],
  })),
);

export function getHotelsFor(destinationSlug: string) {
  return hotels.filter((h) => h.destinationSlug === destinationSlug);
}
