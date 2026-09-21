import Link from 'next/link';
import { buttonStyles } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-sand px-5 pt-20 text-center">
      <p className="text-sm font-semibold text-gold-dark">404</p>
      <h1 className="mt-3 font-display text-4xl text-forest sm:text-5xl">This trail doesn’t lead anywhere</h1>
      <p className="mt-4 max-w-md text-charcoal/70">
        The page you are looking for has moved or never existed. Head back to the destinations and pick a new route.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className={buttonStyles({ variant: 'primary' })}>
          Back home
        </Link>
        <Link href="/destinations" className={buttonStyles({ variant: 'outline' })}>
          Browse destinations
        </Link>
      </div>
    </section>
  );
}
