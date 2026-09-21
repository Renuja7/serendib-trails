import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, Lightbulb, MapPin, Tag, Wallet } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { StarRating } from '@/components/ui/StarRating';
import { buttonStyles } from '@/components/ui/Button';
import { FavoriteButton } from '@/components/destinations/FavoriteButton';
import { Gallery } from '@/components/destinations/Gallery';
import { DestinationMap } from '@/components/destinations/DestinationMap';
import { WeatherCard } from '@/components/destinations/WeatherCard';
import { DestinationCard } from '@/components/destinations/DestinationCard';
import { ReviewSection } from '@/components/destinations/ReviewSection';
import { getDestinationBySlug, getDestinations } from '@/lib/repositories/destinations';
import { getHotelsFor } from '@/lib/data/hotels';
import { INTEREST_LABELS } from '@/lib/constants';
import { formatUSD } from '@/lib/utils';

export const revalidate = 3600;

export async function generateStaticParams() {
  const all = await getDestinations();
  return all.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const d = await getDestinationBySlug(params.slug);
  if (!d) return { title: 'Destination not found' };
  return { title: d.name, description: d.tagline + '. ' + d.description.slice(0, 120) + '…' };
}

export default async function DestinationPage({ params }: { params: { slug: string } }) {
  const [destination, all] = await Promise.all([getDestinationBySlug(params.slug), getDestinations()]);
  if (!destination) notFound();
  const d = destination;

  const nearby = d.nearby.map((slug) => all.find((x) => x.slug === slug)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const hotels = getHotelsFor(d.slug);
  const mapMarkers = [d, ...nearby].map((x) => ({ slug: x.slug, name: x.name, lat: x.lat, lng: x.lng }));

  const quickFacts = [
    { icon: MapPin, label: 'Province', value: d.province },
    { icon: CalendarDays, label: 'Best time', value: d.bestTime },
    { icon: Tag, label: 'Category', value: d.categories.join(', ') },
    { icon: Wallet, label: 'From', value: `${formatUSD(d.priceFrom)} / day` },
  ];

  return (
    <>
      {/* Full-screen hero */}
      <section className="relative flex min-h-[85svh] items-end overflow-hidden bg-deep">
        <SmartImage src={d.image} alt={`${d.name}, ${d.province}`} gradient={d.gradient} priority className="animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-deep/40" />
        <div className="container-x relative z-10 pb-14 pt-40">
          <div className="flex items-center gap-3">
            <StarRating value={d.rating} className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur" />
            <FavoriteButton slug={d.slug} name={d.name} />
          </div>
          <h1 className="mt-5 font-display text-5xl text-white sm:text-6xl lg:text-[80px] lg:leading-none">{d.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">{d.tagline}</p>
        </div>
      </section>

      {/* Quick information */}
      <section className="border-b border-forest/10 bg-white">
        <dl className="container-x grid grid-cols-2 gap-6 py-6 lg:grid-cols-4">
          {quickFacts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
              <div>
                <dt className="text-xs text-charcoal/55">{label}</dt>
                <dd className="font-medium text-forest">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Introduction + weather */}
      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl text-forest sm:text-4xl">About {d.name}</h2>
            <p className="mt-5 max-w-2xl font-serif text-xl leading-[1.75] text-charcoal/85">{d.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/trip-planner`} className={buttonStyles({ variant: 'primary', size: 'md' })}>
                Plan a trip
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link href="/stays" className={buttonStyles({ variant: 'outline', size: 'md' })}>
                Find a stay
              </Link>
            </div>
          </div>
          <WeatherCard lat={d.lat} lng={d.lng} name={d.name} />
        </div>
      </section>

      {/* Gallery */}
      <section className="overflow-hidden bg-sand py-16 sm:py-20">
        <div className="container-x">
          <h2 className="font-display text-3xl text-forest sm:text-4xl">Gallery</h2>
          <div className="mt-8">
            <Gallery images={[d.image, ...d.gallery]} name={d.name} />
          </div>
        </div>
      </section>

      {/* Things to do */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <h2 className="font-display text-3xl text-forest sm:text-4xl">Things to do in {d.name}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.thingsToDo.map((t) => (
              <li key={t.title} className="rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.07)]">
                <p className="text-xs font-semibold text-gold-dark">{INTEREST_LABELS[t.interest]}</p>
                <h3 className="mt-2 font-display text-xl text-forest">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{t.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Map */}
      <section className="section-y bg-sand !py-16">
        <div className="container-x">
          <h2 className="font-display text-3xl text-forest sm:text-4xl">On the map</h2>
          <p className="mt-3 text-charcoal/70">{d.name} and the destinations closest to it.</p>
          <div className="mt-8 h-[440px] overflow-hidden rounded-3xl border border-forest/10">
            <DestinationMap markers={mapMarkers} activeSlug={d.slug} center={[d.lat, d.lng]} zoom={9} scrollWheelZoom />
          </div>
        </div>
      </section>

      {/* Nearby */}
      {nearby.length > 0 && (
        <section className="section-y bg-cream">
          <div className="container-x">
            <h2 className="font-display text-3xl text-forest sm:text-4xl">Nearby destinations</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((n) => (
                <DestinationCard key={n.slug} destination={n} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hotels */}
      {hotels.length > 0 && (
        <section className="section-y bg-sand">
          <div className="container-x">
            <h2 className="font-display text-3xl text-forest sm:text-4xl">Where to stay</h2>
            <p className="mt-3 text-charcoal/70">Sample listings - swap in your own partners or a hotels table.</p>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {hotels.map((h) => (
                <li key={h.id} className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(11,36,26,0.07)]">
                  <div className="relative h-40">
                    <SmartImage src={h.image} alt="" gradient={h.gradient} sizes="(min-width:768px) 30vw, 100vw" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold capitalize text-gold-dark">{h.tier}</p>
                    <h3 className="mt-1 font-display text-xl text-forest">{h.name}</h3>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-charcoal/65">From {formatUSD(h.pricePerNight)} / night</span>
                      <StarRating value={h.rating} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Tips */}
      <section className="section-y bg-forest text-cream">
        <div className="container-x">
          <h2 className="font-display text-3xl sm:text-4xl">Travel tips</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {d.tips.map((tip) => (
              <li key={tip} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <p className="text-cream/85">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <ReviewSection slug={d.slug} name={d.name} />
        </div>
      </section>
    </>
  );
}
