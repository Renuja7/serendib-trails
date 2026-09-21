import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StarRating({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-sm font-medium', className)}>
      <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
      <span>{value.toFixed(1)}</span>
      <span className="sr-only">out of 5</span>
    </span>
  );
}
