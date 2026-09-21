import Link from 'next/link';
import { Logo } from './Logo';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { href: '/destinations', label: 'Destinations' },
      { href: '/experiences', label: 'Experiences' },
      { href: '/stays', label: 'Hotels and Stays' },
      { href: '/stories', label: 'Travel Stories' },
    ],
  },
  {
    title: 'Plan',
    links: [
      { href: '/trip-planner', label: 'Trip Planner' },
      { href: '/destinations#map', label: 'Interactive Map' },
      { href: '/dashboard', label: 'Saved Trips' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/login', label: 'Sign In' },
      { href: '/register', label: 'Create Account' },
      { href: '/about', label: 'About' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-deep text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-cream/65">
            Photography-led guides, a smart trip planner and honest local advice for exploring Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-lg text-cream">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Serendib Trails. An independent project - not affiliated with any tourism authority.</p>
          <p>Map data © OpenStreetMap contributors.</p>
        </div>
      </div>
    </footer>
  );
}
