import { Star } from 'lucide-react';
import { AdminDeleteButton } from '@/components/admin/AdminDeleteButton';
import { StarRating } from '@/components/ui/StarRating';
import { createClient } from '@/lib/supabase/server';
import { formatDate } from '@/lib/utils';

interface ReviewRow {
  id: string;
  destination_slug: string;
  author_name: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

export default async function AdminOverviewPage() {
  const supabase = createClient();

  const [destinations, reviewCount, ratings, recent] = await Promise.all([
    supabase.from('destinations').select('slug', { count: 'exact', head: true }),
    supabase.from('reviews').select('id', { count: 'exact', head: true }),
    supabase.from('reviews').select('rating').limit(1000),
    supabase
      .from('reviews')
      .select('id, destination_slug, author_name, rating, comment, created_at')
      .order('created_at', { ascending: false })
      .limit(10),
  ]);

  const ratingList = (ratings.data ?? []).map((r) => r.rating as number);
  const average = ratingList.length ? ratingList.reduce((a, b) => a + b, 0) / ratingList.length : null;
  const reviews = (recent.data ?? []) as ReviewRow[];

  const stats = [
    { label: 'Destinations in database', value: String(destinations.count ?? 0) },
    { label: 'Reviews posted', value: String(reviewCount.count ?? 0) },
    { label: 'Average rating', value: average ? average.toFixed(1) : '-' },
  ];

  return (
    <div className="space-y-12">
      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)]">
            <p className="text-sm text-charcoal/60">{s.label}</p>
            <p className="mt-2 flex items-center gap-2 font-display text-4xl text-forest">
              {s.value}
              {s.label === 'Average rating' && average ? <Star className="h-6 w-6 fill-gold text-gold" aria-hidden /> : null}
            </p>
          </div>
        ))}
      </div>

      <section aria-labelledby="recent-reviews">
        <h2 id="recent-reviews" className="font-display text-3xl text-forest">
          Latest reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="mt-6 rounded-3xl bg-sand p-8 text-charcoal/70">No reviews yet. They will appear here for moderation.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {reviews.map((r) => (
              <li key={r.id} className="flex items-start justify-between gap-4 rounded-2xl bg-white p-5 shadow-[0_4px_20px_rgba(11,36,26,0.06)]">
                <div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold text-forest">{r.author_name || 'Traveller'}</span>
                    <span className="text-charcoal/50">on {r.destination_slug}</span>
                    <StarRating value={r.rating} />
                  </p>
                  <p className="mt-2 text-charcoal/80">{r.comment}</p>
                  <p className="mt-2 text-xs text-charcoal/50">{formatDate(r.created_at)}</p>
                </div>
                <AdminDeleteButton
                  url={`/api/admin/reviews/${r.id}`}
                  label="Delete review"
                  confirmText="Delete this review permanently?"
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
