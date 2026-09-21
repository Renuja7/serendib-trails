'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const SLIDES = [
  { label: 'Sigiriya sunrise', image: '/images/hero/sigiriya.jpg', gradient: 'linear-gradient(160deg,#0B241A 0%,#3A5A40 45%,#D4A856 100%)' },
  { label: 'Ella train journey', image: '/images/hero/ella.jpg', gradient: 'linear-gradient(160deg,#0B241A 0%,#2f6b4a 50%,#c9d6a0 100%)' },
  { label: 'Mirissa beach', image: '/images/hero/mirissa.jpg', gradient: 'linear-gradient(160deg,#0B3040 0%,#1f7a8a 50%,#f0d9a8 100%)' },
  { label: 'Yala wildlife', image: '/images/hero/yala.jpg', gradient: 'linear-gradient(160deg,#2a1d0a 0%,#8a6a2a 50%,#D4A856 100%)' },
  { label: 'Galle Fort sunset', image: '/images/hero/galle.jpg', gradient: 'linear-gradient(160deg,#1a2a3a 0%,#8a5a3a 55%,#f0b96a 100%)' },
];

const INTERVAL_MS = 6500;

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-deep" aria-label="Welcome">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.label}
          className={cn('absolute inset-0 transition-opacity duration-[1600ms]', i === active ? 'opacity-100' : 'opacity-0')}
          aria-hidden={i !== active}
        >
          <SmartImage
            src={slide.image}
            alt={slide.label}
            gradient={slide.gradient}
            priority={i === 0}
            className={i === active ? 'animate-kenburns' : ''}
          />
        </div>
      ))}

      {/* Readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/35 to-deep/45" />

      <div className="container-x relative z-10 pb-28 pt-40 sm:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-5 text-sm font-semibold tracking-[0.18em] text-gold"
        >
          WELCOME TO SRI LANKA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-[72px]"
        >
          Discover the Pearl
          <br />
          of the Indian Ocean
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/85"
        >
          Ancient cities, golden beaches and unforgettable adventures are waiting for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Link href="/destinations" className={buttonStyles({ variant: 'gold', size: 'lg' })}>
            Explore Destinations
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <Link href="/trip-planner" className={buttonStyles({ variant: 'outline-light', size: 'lg' })}>
            Plan Your Journey
          </Link>
        </motion.div>
      </div>

      {/* Slide caption + controls */}
      <div className="absolute bottom-8 right-5 z-10 hidden items-center gap-4 sm:right-8 md:flex">
        <p className="text-sm text-white/80" aria-live="polite">
          {SLIDES[active].label}
        </p>
        <div className="flex gap-2" role="group" aria-label="Choose slide">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.label}
              onClick={() => setActive(i)}
              aria-label={`Show ${slide.label}`}
              aria-current={i === active}
              className={cn('h-1.5 rounded-full transition-all', i === active ? 'w-8 bg-gold' : 'w-3 bg-white/50 hover:bg-white/80')}
            />
          ))}
        </div>
      </div>

      <a
        href="#experiences"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 animate-scroll-hint flex-col items-center gap-1 text-xs text-white/80 md:left-8 md:translate-x-0"
      >
        Scroll to Explore
        <ArrowDown className="h-4 w-4" aria-hidden />
      </a>
    </section>
  );
}
