'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, LayoutList, Map as MapIcon } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { WeatherInline } from '@/components/destinations/WeatherCard';
import { DestinationMap } from '@/components/destinations/DestinationMap';
import { cn } from '@/lib/utils';
import type { Destination } from '@/types';

export function DestinationExplorer({ destinations }: { destinations: Destination[] }) {
  const [activeSlug, setActiveSlug] = useState(
    destinations.find((d) => d.slug === 'ella')?.slug ?? destinations[0]?.slug,
  );
  const [view, setView] = useState<'list' | 'map'>('list');
  const active = destinations.find((d) => d.slug === activeSlug) ?? destinations[0];
  if (!active) return null;

  return (
    <section className="section-y bg-sand">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Destination explorer"
            title="Choose a place, see it change"
            description="Tap a destination for a closer look, current weather and the best time to go."
          />
          <div className="inline-flex self-start rounded-full bg-white p-1 shadow-sm sm:self-auto" role="group" aria-label="Explorer view">
            {([
              ['list', LayoutList, 'List'],
              ['map', MapIcon, 'Map'],
            ] as const).map(([key, Icon, label]) => (
              <button
                key={key}
                onClick={() => setView(key)}
                aria-pressed={view === key}
                className={cn(
                  'flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors',
                  view === key ? 'bg-forest text-cream' : 'text-forest hover:bg-sand',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[280px_1fr]">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Destinations">
            {destinations.map((d) => {
              const isActive = d.slug === active.slug;
              return (
                <li key={d.slug} className="shrink-0 lg:shrink">
                  <button
                    onClick={() => setActiveSlug(d.slug)}
                    aria-pressed={isActive}
                    className={cn(
                      'flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-left transition-colors',
                      isActive ? 'bg-forest text-cream shadow-lg' : 'bg-white/70 text-forest hover:bg-white',
                    )}
                  >
                    <span>
                      <span className="block font-display text-xl leading-tight">{d.name}</span>
                      <span className={cn('block text-xs', isActive ? 'text-cream/65' : 'text-charcoal/55')}>{d.province}</span>
                    </span>
                    <ArrowRight className={cn('hidden h-4 w-4 transition-opacity lg:block', isActive ? 'opacity-100 text-gold' : 'opacity-0')} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative isolate h-[560px] overflow-hidden rounded-[2rem] bg-forest shadow-[0_20px_50px_rgba(11,36,26,0.2)]">
            {view === 'list' ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <SmartImage src={active.image} alt={`${active.name}, ${active.province}`} gradient={active.gradient} sizes="(min-width:1024px) 65vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                    <p className="text-sm font-medium text-gold">{active.province}</p>
                    <h3 className="mt-1 font-display text-4xl text-white sm:text-5xl">{active.name}</h3>
                    <p className="mt-3 max-w-xl text-white/85 line-clamp-3">{active.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <WeatherInline lat={active.lat} lng={active.lng} />
                      <span className="inline-flex items-center gap-2 text-sm text-white/85">
                        <CalendarDays className="h-4 w-4 text-gold" aria-hidden /> Best time: {active.bestTime}
                      </span>
                    </div>

                    <Link href={`/destinations/${active.slug}`} className={buttonStyles({ variant: 'gold', size: 'md', className: 'mt-7' })}>
                      Explore {active.name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="absolute inset-0">
                <DestinationMap
                  markers={destinations.map((d) => ({ slug: d.slug, name: d.name, lat: d.lat, lng: d.lng }))}
                  activeSlug={active.slug}
                  onSelect={setActiveSlug}
                />
                <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
                  <div>
                    <p className="font-display text-xl text-forest">{active.name}</p>
                    <p className="text-xs text-charcoal/60">{active.tagline}</p>
                  </div>
                  <Link href={`/destinations/${active.slug}`} className={buttonStyles({ variant: 'primary', size: 'sm' })}>
                    Explore
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
