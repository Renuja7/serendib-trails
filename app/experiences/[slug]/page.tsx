import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { buttonStyles } from '@/components/ui/Button';
import { DestinationCard } from '@/components/destinations/DestinationCard';
import { experiences, getExperience } from '@/lib/data/experiences';
import { getDestinations } from '@/lib/repositories/destinations';

export const revalidate = 3600;

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = getExperience(params.slug);
  return e ? { title: e.title, description: e.description } : { title: 'Experience not found' };
}

export default async function ExperiencePage({ params }: { params: { slug: string } }) {
  const experience = getExperience(params.slug);
  if (!experience) notFound();
  const e = experience;

  const all = await getDestinations();
  const places = e.destinations.map((s) => all.find((d) => d.slug === s)).filter((d): d is NonNullable<typeof d> => Boolean(d));
  const plannerHref = e.interest ? `/trip-planner?interests=${e.interest}` : '/trip-planner';

  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-deep">
        <SmartImage src={e.image} alt={e.title} gradient={e.gradient} priority className="animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-deep/40" />
        <div className="container-x relative z-10 pb-14 pt-40">
          <p className="text-sm font-semibold text-gold">Experience</p>
          <h1 className="mt-3 font-display text-5xl text-white sm:text-6xl lg:text-7xl">{e.title}</h1>
          <p className="mt-4 text-xl text-white/85">{e.tagline}</p>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-x">
          <p className="max-w-3xl font-serif text-2xl leading-[1.7] text-charcoal/85">{e.description}</p>

          <h2 className="mt-16 font-display text-3xl text-forest sm:text-4xl">Best places for {e.title.toLowerCase()}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-forest p-8 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">Build a trip around {e.title.toLowerCase()}</h2>
              <p className="mt-2 text-cream/70">We’ll pre-select it in the planner and add the rest of your route.</p>
            </div>
            <Link href={plannerHref} className={buttonStyles({ variant: 'gold', size: 'lg' })}>
              Plan my trip
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
