import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminNav } from '@/components/admin/AdminNav';
import { buttonStyles } from '@/components/ui/Button';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { getCurrentUserWithRole, isStaff } from '@/lib/supabase/roles';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };
export const dynamic = 'force-dynamic';

function Message({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-h-screen bg-sand pb-20 pt-36">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
        <h1 className="font-display text-3xl text-forest">{title}</h1>
        <div className="mt-4 space-y-3 text-charcoal/75">{children}</div>
        <Link href="/" className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-6' })}>
          Back to the site
        </Link>
      </div>
    </section>
  );
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) {
    return (
      <Message title="Admin is off in demo mode">
        <p>The admin dashboard manages destinations and reviews stored in Supabase.</p>
        <p>Add your Supabase keys to .env.local, run the schema, and restart the app (INSTRUCTIONS.txt, steps 6 and 7).</p>
      </Message>
    );
  }

  const current = await getCurrentUserWithRole();
  if (!current) redirect('/login?next=/admin');

  if (!isStaff(current.role)) {
    return (
      <Message title="You do not have access">
        <p>This area is for admins and content editors.</p>
        <p>To make your account an admin, change its role in the Supabase table editor (INSTRUCTIONS.txt, step 8).</p>
      </Message>
    );
  }

  return (
    <>
      <header className="bg-forest pb-8 pt-32 text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <p className="text-sm font-semibold text-gold">{current.role === 'ADMIN' ? 'Admin' : 'Content editor'}</p>
            <h1 className="mt-1 font-display text-4xl">Dashboard</h1>
          </div>
          <AdminNav />
        </div>
      </header>
      <div className="min-h-[60vh] bg-cream pb-20 pt-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
      </div>
    </>
  );
}
