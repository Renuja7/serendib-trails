import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { SmartImage } from '@/components/ui/SmartImage';
import { StarRating } from '@/components/ui/StarRating';
import { hotels } from '@/lib/data/hotels';
import { destinations } from '@/lib/data/destinations';
import { BUDGETS, BUDGET_LABELS, type Budget } from '@/lib/constants';
import { cn, formatUSD } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Hotels and Stays',
  description: 'Guesthouses, boutique hotels and villas across Sri Lanka.',
};

export default function StaysPage({ searchParams }: { searchParams: { tier?: string; destination?: string } }) {
  const tier = BUDGETS.includes(searchParams.tier as Budget) ? (searchParams.tier as Budget) : undefined;
  const destination = destinations.find((d) => d.slug === searchParams.destination)?.slug;

  const list = hotels.filter((h) => (!tier || h.tier === tier) && (!destination || h.destinationSlug === destination));
  const href = (t?: string, d?: string) => {
    const q = new URLSearchParams();
    if (t) q.set('tier', t);
    if (d) q.set('destination', d);
    const s = q.toString();
    return s ? `/stays?${s}` : '/stays';
  };

  const chip = (active: boolean) =>
    cn(
      'rounded-full border px-4 py-1.5 text-sm transition-colors',
      active ? 'border-forest bg-forest text-cream' : 'border-forest/20 bg-white text-forest hover:border-forest',
    );

  return (
    <>
      <PageHeader
        eyebrow="Hotels and stays"
        title="A comfortable bed in every corner"
        description="Sample listings for layout and filtering. Replace them with real partners or your own hotels table."
      />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x">
          <div className="flex flex-wrap gap-2" aria-label="Filter by budget">
            <Link href={href(undefined, destination)} className={chip(!tier)}>All budgets</Link>
            {BUDGETS.map((b) => (
              <Link key={b} href={href(b, destination)} className={chip(tier === b)}>
                {BUDGET_LABELS[b].label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Filter by destination">
            <Link href={href(tier)} className={chip(!destination)}>All places</Link>
            {destinations.map((d) => (
              <Link key={d.slug} href={href(tier, d.slug)} className={chip(destination === d.slug)}>
                {d.name}
              </Link>
            ))}
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((h) => (
              <li key={h.id} className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(11,36,26,0.07)]">
                <div className="relative h-48">
                  <SmartImage src={h.image} alt="" gradient={h.gradient} sizes="(min-width:1024px) 30vw, 100vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-gold-dark">
                    {BUDGET_LABELS[h.tier].label} · {destinations.find((d) => d.slug === h.destinationSlug)?.name}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-forest">{h.name}</h3>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-charcoal/65">From {formatUSD(h.pricePerNight)} / night</span>
                    <StarRating value={h.rating} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className="mt-10 rounded-3xl bg-sand p-8 text-center text-charcoal/70">No stays match these filters.</p>}
        </div>
      </section>
    </>
  );
}
