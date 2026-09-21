import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow && (
        <p className={cn('mb-3 text-sm font-semibold tracking-wide', light ? 'text-gold' : 'text-gold-dark')}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-3xl leading-tight sm:text-4xl lg:text-[48px] lg:leading-[1.1]',
          light ? 'text-cream' : 'text-forest',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed', light ? 'text-cream/75' : 'text-charcoal/70')}>
          {description}
        </p>
      )}
    </div>
  );
}
