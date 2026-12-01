'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Menu, Search, X } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { Logo } from './Logo';
import { SearchDialog } from './SearchDialog';
import { buttonStyles } from '@/components/ui/Button';
import { NAV_LINKS } from '@/lib/constants';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

/** Pages that open with a full-bleed photo keep the navbar transparent until you scroll. */
const HERO_ROUTE = /^\/(destinations|experiences|stories)\/[^/]+$/;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const hasHero = pathname === '/' || HERO_ROUTE.test(pathname);
  const solid = !hasHero || scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const linkClass = (href: string) => {
    const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
    return cn(
      'relative py-2 text-[13px] font-medium tracking-wide transition-colors',
      solid ? 'text-charcoal hover:text-forest' : 'text-white/90 hover:text-white',
      active && (solid ? 'text-forest' : 'text-white'),
      'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform',
      active ? 'after:scale-x-100' : 'hover:after:scale-x-100',
    );
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          solid ? 'bg-white shadow-[0_2px_20px_rgba(11,36,26,0.08)]' : 'bg-transparent',
        )}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <Logo light={!solid} />

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={cn(
                'rounded-full p-2.5 transition-colors',
                solid ? 'text-forest hover:bg-sand' : 'text-white hover:bg-white/15',
              )}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <div className="hidden items-center gap-3 lg:flex">
              {user ? (
                <>
                  <Link href="/dashboard" className={linkClass('/dashboard')}>
                    My Trips
                  </Link>
                  <form action="/auth/signout" method="post">
                    <button
                      className={cn('rounded-full p-2.5', solid ? 'text-forest hover:bg-sand' : 'text-white hover:bg-white/15')}
                      aria-label="Sign out"
                    >
                      <LogOut className="h-[18px] w-[18px]" />
                    </button>
                  </form>
                </>
              ) : (
                <Link href="/dashboard" className={linkClass('/dashboard')}>
                  My Trips
                </Link>
              )}
              <Link href="/trip-planner" className={buttonStyles({ variant: 'gold', size: 'sm' })}>
                Plan My Trip
              </Link>
            </div>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={cn('rounded-full p-2.5 lg:hidden', solid ? 'text-forest hover:bg-sand' : 'text-white hover:bg-white/15')}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-forest/10 bg-white lg:hidden"
            >
              <ul className="space-y-1 px-5 py-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block rounded-xl px-3 py-3 text-base font-medium text-forest hover:bg-sand">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="flex flex-col gap-3 pt-3">
                  <Link href="/trip-planner" className={buttonStyles({ variant: 'gold', size: 'md' })}>
                    Plan My Trip
                  </Link>
                  {user ? (
                    <>
                      <Link href="/dashboard" className={buttonStyles({ variant: 'outline', size: 'md' })}>
                        My Trips
                      </Link>
                      <form action="/auth/signout" method="post">
                        <button className={buttonStyles({ variant: 'ghost', size: 'md', className: 'w-full' })}>Sign out</button>
                      </form>
                    </>
                  ) : (
                    <Link href="/dashboard" className={buttonStyles({ variant: 'outline', size: 'md' })}>
                      My Trips
                    </Link>
                  )}
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
