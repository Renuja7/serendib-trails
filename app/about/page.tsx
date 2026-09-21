import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { buttonStyles } from '@/components/ui/Button';
import { PHOTO_CREDITS } from '@/lib/data/photoCredits';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Serendib Trails and the technology behind it.',
};

const STACK = [
  'Next.js (App Router) + React + TypeScript',
  'Tailwind CSS with a custom green-and-gold palette',
  'Framer Motion and Swiper for motion and sliders',
  'Supabase PostgreSQL, Auth and Row Level Security',
  'React Leaflet + OpenStreetMap for the interactive map',
  'OpenWeather (server-side) for weather',
  'React Hook Form + Zod for validated forms',
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A travel guide built around the way people plan"
        description="Serendib Trails combines photography-led storytelling with tools that help you decide: a trip planner, a live map, weather and saved places."
      />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="max-w-xl space-y-5 font-serif text-xl leading-[1.75] text-charcoal/85">
            <p>
              Most tourism sites are beautiful but leave you to work out the route yourself. We wanted to keep the beauty
              and add the planning: pick your interests, get a sensible day-by-day route, and see it on a map.
            </p>
            <p>
              This is an independent portfolio project. The content, palette and layout are original, and the photography
              comes from Wikimedia Commons under free licences (credited below).
            </p>
            <Link href="/trip-planner" className={buttonStyles({ variant: 'primary', size: 'md', className: '!font-sans' })}>
              Try the trip planner
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
            <h2 className="font-display text-2xl text-forest">Built with</h2>
            <ul className="mt-5 space-y-3 text-charcoal/80">
              {STACK.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mt-12">
          <details className="group rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
            <summary className="cursor-pointer font-display text-2xl text-forest">Photo credits</summary>
            <p className="mt-4 max-w-3xl text-sm text-charcoal/70">
              All photographs are from Wikimedia Commons, cropped and compressed for the web, and used under the licence
              shown. Some stay photos show real properties; the hotel names on this site are fictional.
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm text-charcoal/80 md:grid-cols-2">
              {PHOTO_CREDITS.map((credit) => (
                <li key={credit.url}>
                  <a href={credit.url} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-2">
                    {credit.title.replace(/\.(jpe?g)$/i, '')}
                  </a>{' '}
                  by {credit.author} ({credit.license})
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}
