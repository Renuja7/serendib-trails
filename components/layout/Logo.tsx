import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn('inline-flex items-center gap-2.5', className)} aria-label="Serendib Trails home">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="20" cy="20" r="19" fill="none" stroke="#D4A856" strokeWidth="1.5" />
        <path d="M20 7c6 5 9 10 9 15a9 9 0 0 1-18 0c0-5 3-10 9-15Z" fill="#D4A856" />
        <path d="M20 12v22" stroke={light ? '#0B241A' : '#12372A'} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 22l5-4M20 27l6-5M20 22l-5-4M20 27l-6-5" stroke={light ? '#0B241A' : '#12372A'} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className={cn('font-display text-xl leading-none', light ? 'text-cream' : 'text-forest')}>
        Serendib <span className="text-gold-dark">Trails</span>
      </span>
    </Link>
  );
}
