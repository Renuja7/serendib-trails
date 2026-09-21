import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';

const STEPS = [
  { title: 'How long?', text: '3, 5, 7 or 14 days' },
  { title: 'What budget?', text: 'Budget, comfort or luxury' },
  { title: 'What do you love?', text: 'Beaches, wildlife, heritage, hiking, food, wellness' },
  { title: 'Who’s coming?', text: 'Solo, couple, family or friends' },
];

export function PlannerTeaser() {
  return (
    <section className="section-y bg-forest text-cream">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            light
            eyebrow="Smart trip planner"
            title="Get a day-by-day route in under a minute"
            description="Answer four quick questions and we’ll build an itinerary that follows a sensible route around the island, with a map and a rough cost per person."
          />
          <Link href="/trip-planner" className={buttonStyles({ variant: 'gold', size: 'lg', className: 'mt-9' })}>
            Start planning
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-semibold text-deep">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl">{s.title}</h3>
              <p className="mt-1 text-sm text-cream/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
