import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { experiences } from '@/lib/data/experiences';
import type { Experience } from '@/types';

export function ExperienceCard({ experience: e }: { experience: Experience }) {
  return (
    <Link
      href={`/experiences/${e.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-forest"
    >
      <SmartImage
        src={e.image}
        alt=""
        gradient={e.gradient}
        sizes="(min-width:1024px) 25vw, 50vw"
        className="transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent transition-opacity duration-500 group-hover:from-deep/95" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-display text-2xl text-white transition-transform duration-500 group-hover:-translate-y-2 sm:text-[28px]">
          {e.title}
        </h3>
        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
          <div className="overflow-hidden">
            <p className="text-sm text-white/85">{e.tagline}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
              Explore
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ExperienceGrid() {
  return (
    <section id="experiences" className="section-y bg-cream scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Explore by experience"
            title="Start with what moves you"
            description="Eight ways to see the island. Pick the one that sounds like your kind of trip - you can always mix them later in the trip planner."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {experiences.map((e) => (
            <ExperienceCard key={e.slug} experience={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
