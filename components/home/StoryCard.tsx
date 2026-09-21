import Link from 'next/link';
import { Clock } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/lib/utils';
import type { Story } from '@/types';

export function StoryCard({ story: s, variant = 'small' }: { story: Story; variant?: 'large' | 'small' }) {
  const large = variant === 'large';
  return (
    <Link
      href={`/stories/${s.slug}`}
      className={cn(
        'group relative flex overflow-hidden rounded-3xl bg-forest',
        large ? 'min-h-[420px] lg:h-full lg:min-h-[560px]' : 'min-h-[260px]',
      )}
    >
      <SmartImage
        src={s.image}
        alt=""
        gradient={s.gradient}
        sizes={large ? '(min-width:1024px) 55vw, 100vw' : '(min-width:1024px) 35vw, 100vw'}
        className="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-transparent" />

      <div className="relative mt-auto p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-wide text-gold">{s.category}</p>
        <h3 className={cn('mt-2 font-display text-white', large ? 'max-w-lg text-3xl sm:text-4xl' : 'text-xl sm:text-2xl')}>
          {s.title}
        </h3>
        {large && <p className="mt-3 max-w-md text-white/80">{s.excerpt}</p>}
        <p className="mt-4 flex items-center gap-1.5 text-xs text-white/70">
          <Clock className="h-3.5 w-3.5" aria-hidden /> {s.readTime} min read
        </p>
      </div>
    </Link>
  );
}
