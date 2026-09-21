import { cn } from '@/lib/utils';

/** Dark green banner for listing pages; leaves room for the fixed navbar. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('bg-forest pb-14 pt-36 text-cream', className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {eyebrow && <p className="mb-3 text-sm font-semibold text-gold">{eyebrow}</p>}
        <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
