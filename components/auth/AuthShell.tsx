import Link from 'next/link';
import { buttonStyles } from '@/components/ui/Button';
import { isSupabaseConfigured } from '@/lib/supabase/config';

function DemoNotice() {
  return (
    <div className="mt-6 rounded-2xl border border-gold/40 bg-sand p-5 text-sm leading-relaxed text-charcoal/80">
      <p className="font-semibold text-forest">Accounts are switched off in demo mode</p>
      <p className="mt-2">
        Sign-in, saved trips in your account and reviews need a free Supabase project. Add your keys to{' '}
        <code className="rounded bg-white px-1.5 py-0.5 text-xs">.env.local</code> and restart the app (see INSTRUCTIONS.txt,
        step 6). Until then, favourites and saved trips are kept on this device.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/trip-planner" className={buttonStyles({ variant: 'primary', size: 'sm' })}>
          Plan a trip
        </Link>
        <Link href="/destinations" className={buttonStyles({ variant: 'outline', size: 'sm' })}>
          Browse destinations
        </Link>
      </div>
    </div>
  );
}

/** Shared frame for the login, register and password pages. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-sand pb-20 pt-32">
      <div className="mx-auto max-w-md px-5">
        <div className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(11,36,26,0.08)] sm:p-10">
          <h1 className="font-display text-3xl text-forest">{title}</h1>
          {subtitle && <p className="mt-2 text-charcoal/70">{subtitle}</p>}
          {isSupabaseConfigured ? <div className="mt-8">{children}</div> : <DemoNotice />}
        </div>
        {isSupabaseConfigured && footer && <p className="mt-6 text-center text-sm text-charcoal/70">{footer}</p>}
      </div>
    </section>
  );
}
