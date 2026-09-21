import type { Destination, ThingToDo } from '@/types';

/** Shape of a row in the `destinations` table (see supabase/schema.sql). */
export interface DestinationRow {
  slug: string;
  name: string;
  province: string;
  tagline: string;
  description: string;
  categories: string[] | null;
  rating: number | null;
  price_from: number | null;
  best_time: string | null;
  image_url: string | null;
  gallery: string[] | null;
  gradient: string | null;
  lat: number;
  lng: number;
  things_to_do: ThingToDo[] | null;
  tips: string[] | null;
  nearby: string[] | null;
  interests: Destination['interests'] | null;
  route_order: number | null;
  remote: boolean | null;
}

const DEFAULT_GRADIENT = 'linear-gradient(150deg,#0B241A 0%,#3A5A40 60%,#D4A856 100%)';

export function rowToDestination(row: DestinationRow): Destination {
  return {
    slug: row.slug,
    name: row.name,
    province: row.province,
    tagline: row.tagline,
    description: row.description,
    categories: row.categories ?? [],
    rating: Number(row.rating ?? 4.5),
    priceFrom: row.price_from ?? 0,
    bestTime: row.best_time ?? 'All year',
    image: row.image_url ?? `/images/destinations/${row.slug}.jpg`,
    gallery: row.gallery ?? [],
    gradient: row.gradient ?? DEFAULT_GRADIENT,
    lat: row.lat,
    lng: row.lng,
    thingsToDo: row.things_to_do ?? [],
    tips: row.tips ?? [],
    nearby: row.nearby ?? [],
    interests: row.interests ?? {},
    routeOrder: row.route_order ?? 99,
    remote: row.remote ?? false,
  };
}

export function destinationToRow(d: Destination): DestinationRow {
  return {
    slug: d.slug,
    name: d.name,
    province: d.province,
    tagline: d.tagline,
    description: d.description,
    categories: d.categories,
    rating: d.rating,
    price_from: d.priceFrom,
    best_time: d.bestTime,
    image_url: d.image,
    gallery: d.gallery,
    gradient: d.gradient,
    lat: d.lat,
    lng: d.lng,
    things_to_do: d.thingsToDo,
    tips: d.tips,
    nearby: d.nearby,
    interests: d.interests,
    route_order: d.routeOrder,
    remote: d.remote ?? false,
  };
}
