import Link from 'next/link';
import { Pencil, Plus } from 'lucide-react';
import { AdminDeleteButton } from '@/components/admin/AdminDeleteButton';
import { buttonStyles } from '@/components/ui/Button';
import { getCurrentUserWithRole } from '@/lib/supabase/roles';
import { createClient } from '@/lib/supabase/server';
import { formatUSD } from '@/lib/utils';

interface Row {
  slug: string;
  name: string;
  province: string;
  price_from: number | null;
  rating: number | null;
}

export default async function AdminDestinationsPage() {
  const [current, result] = await Promise.all([
    getCurrentUserWithRole(),
    createClient().from('destinations').select('slug, name, province, price_from, rating').order('route_order', { ascending: true }),
  ]);
  const rows = (result.data ?? []) as Row[];
  const isAdmin = current?.role === 'ADMIN';

  if (rows.length === 0) {
    return (
      <div className="max-w-2xl rounded-3xl bg-sand p-8 text-charcoal/80">
        <h2 className="font-display text-2xl text-forest">Your destinations table is empty</h2>
        <p className="mt-3 leading-relaxed">
          The public site is currently showing the built-in sample destinations. Copy them into Supabase first, so they
          can be edited here. Adding a destination to an empty table would hide the samples.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-deep p-4 text-sm text-cream">npm run db:seed</pre>
        <p className="mt-3 text-sm text-charcoal/60">Reload this page afterwards (INSTRUCTIONS.txt, step 7).</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl text-forest">Destinations</h2>
        <Link href="/admin/destinations/new" className={buttonStyles({ variant: 'primary', size: 'md' })}>
          <Plus className="h-4 w-4" aria-hidden /> New destination
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-forest/10 text-charcoal/60">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Province</th>
              <th className="px-6 py-4 font-medium">From</th>
              <th className="px-6 py-4 font-medium">Rating</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug} className="border-b border-forest/5 last:border-0">
                <td className="px-6 py-4">
                  <Link href={`/destinations/${r.slug}`} className="font-semibold text-forest hover:underline">
                    {r.name}
                  </Link>
                  <p className="text-xs text-charcoal/50">/{r.slug}</p>
                </td>
                <td className="px-6 py-4 text-charcoal/75">{r.province}</td>
                <td className="px-6 py-4 text-charcoal/75">{r.price_from ? formatUSD(r.price_from) : '-'}</td>
                <td className="px-6 py-4 text-charcoal/75">{r.rating ?? '-'}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/destinations/${r.slug}/edit`}
                      aria-label={`Edit ${r.name}`}
                      className="rounded-full p-2 text-charcoal/60 transition-colors hover:bg-sand hover:text-forest"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    {isAdmin && (
                      <AdminDeleteButton
                        url={`/api/admin/destinations/${r.slug}`}
                        label={`Delete ${r.name}`}
                        confirmText={`Delete ${r.name}? This cannot be undone.`}
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
