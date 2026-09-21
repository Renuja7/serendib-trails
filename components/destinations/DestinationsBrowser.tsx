'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGrid, Map as MapIcon, Search } from 'lucide-react';
import { DestinationCard } from './DestinationCard';
import { DestinationMap } from './DestinationMap';
import { cn } from '@/lib/utils';
import type { Destination } from '@/types';

type Sort = 'featured' | 'rating' | 'price' | 'name';

export function DestinationsBrowser({ destinations }: { destinations: Destination[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [province, setProvince] = useState('All');
  const [sort, setSort] = useState<Sort>('featured');
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [activeSlug, setActiveSlug] = useState<string | undefined>();

  const categories = useMemo(() => ['All', ...Array.from(new Set(destinations.flatMap((d) => d.categories))).sort()], [destinations]);
  const provinces = useMemo(() => ['All', ...Array.from(new Set(destinations.map((d) => d.province))).sort()], [destinations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter(
      (d) =>
        (category === 'All' || d.categories.includes(category)) &&
        (province === 'All' || d.province === province) &&
        (!q || `${d.name} ${d.tagline} ${d.province}`.toLowerCase().includes(q)),
    );
    const sorters: Record<Sort, (a: Destination, b: Destination) => number> = {
      featured: (a, b) => a.routeOrder - b.routeOrder,
      rating: (a, b) => b.rating - a.rating,
      price: (a, b) => a.priceFrom - b.priceFrom,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return [...list].sort(sorters[sort]);
  }, [destinations, query, category, province, sort]);

  const active = filtered.find((d) => d.slug === activeSlug);

  return (
    <div id="map" className="scroll-mt-28">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or province"
            aria-label="Search destinations"
            className="h-11 w-full rounded-full border border-forest/20 bg-white pl-11 pr-4 text-sm outline-none focus:border-forest focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="province">Province</label>
          <select
            id="province"
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="h-11 rounded-full border border-forest/20 bg-white px-4 text-sm"
          >
            {provinces.map((p) => (
              <option key={p} value={p}>{p === 'All' ? 'All provinces' : p}</option>
            ))}
          </select>

          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-11 rounded-full border border-forest/20 bg-white px-4 text-sm"
          >
            <option value="featured">Route order</option>
            <option value="rating">Top rated</option>
            <option value="price">Lowest price</option>
            <option value="name">Name A–Z</option>
          </select>

          <div className="inline-flex rounded-full border border-forest/20 bg-white p-1" role="group" aria-label="View">
            {([
              ['grid', LayoutGrid, 'Grid'],
              ['map', MapIcon, 'Map'],
            ] as const).map(([key, Icon, label]) => (
              <button
                key={key}
                onClick={() => setView(key)}
                aria-pressed={view === key}
                className={cn(
                  'flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors',
                  view === key ? 'bg-forest text-cream' : 'text-forest hover:bg-sand',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm transition-colors',
              category === c ? 'border-forest bg-forest text-cream' : 'border-forest/20 bg-white text-forest hover:border-forest',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-charcoal/60" aria-live="polite">
        {filtered.length} destination{filtered.length === 1 ? '' : 's'}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-sand p-10 text-center">
          <p className="font-display text-2xl text-forest">Nothing matches those filters</p>
          <p className="mt-2 text-charcoal/70">Clear a filter or try a different search.</p>
          <button
            onClick={() => {
              setQuery('');
              setCategory('All');
              setProvince('All');
            }}
            className="mt-4 text-sm font-semibold text-forest underline"
          >
            Reset filters
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((d, i) => (
            <DestinationCard key={d.slug} destination={d} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="h-[520px] overflow-hidden rounded-3xl border border-forest/10">
            <DestinationMap
              markers={filtered.map((d) => ({ slug: d.slug, name: d.name, lat: d.lat, lng: d.lng }))}
              activeSlug={activeSlug}
              onSelect={setActiveSlug}
              scrollWheelZoom
            />
          </div>
          <aside className="rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
            {active ? (
              <>
                <h2 className="font-display text-2xl text-forest">{active.name}</h2>
                <p className="mt-1 text-sm text-charcoal/60">{active.province}</p>
                <p className="mt-3 text-sm text-charcoal/75">{active.tagline}</p>
                <Link href={`/destinations/${active.slug}`} className="mt-5 inline-block text-sm font-semibold text-forest underline">
                  Open destination guide
                </Link>
              </>
            ) : (
              <p className="text-sm text-charcoal/65">Select a pin to preview a destination.</p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
