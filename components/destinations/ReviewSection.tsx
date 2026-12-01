'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Textarea } from '@/components/ui/Input';
import { StarRating } from '@/components/ui/StarRating';
import { reviewFormSchema, type ReviewFormValues } from '@/lib/validations';
import { formatDate, cn } from '@/lib/utils';
import type { Review } from '@/types';

export function ReviewSection({ slug, name }: { slug: string; name: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ tone: 'ok' | 'info' | 'error'; text: string } | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: { rating: 0, comment: '' },
  });
  const rating = watch('rating');

  // Static (GitHub Pages) build: reviews are kept in this browser only.
  const storageKey = `st:reviews:${slug}`;
  const readLocal = useCallback((): Review[] => {
    try {
      return JSON.parse(window.localStorage.getItem(storageKey) ?? '[]') as Review[];
    } catch {
      return [];
    }
  }, [storageKey]);

  const load = useCallback(async () => {
    setReviews(readLocal());
    setLoading(false);
  }, [readLocal]);

  useEffect(() => {
    load();
  }, [load]);

  const onSubmit = handleSubmit(async (values) => {
    setNotice(null);
    setNeedsLogin(false);
    const review = {
      id: `${Date.now()}`,
      author: 'You',
      rating: values.rating,
      comment: values.comment,
      created_at: new Date().toISOString(),
    } as Review;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([review, ...readLocal()]));
      reset({ rating: 0, comment: '' });
      setNotice({ tone: 'ok', text: 'Thanks - your review is saved on this device (demo version).' });
      load();
    } catch {
      setNotice({ tone: 'error', text: 'Could not save your review on this device.' });
    }
  });

  return (
    <section aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="font-display text-3xl text-forest sm:text-4xl">
        Traveller reviews
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          {loading && <div className="h-24 animate-pulse rounded-2xl bg-sand" />}
          {!loading && reviews.length === 0 && (
            <p className="rounded-2xl bg-sand p-6 text-charcoal/70">
              No reviews for {name} yet. Been there? Be the first to share what you loved.
            </p>
          )}
          {reviews.map((r) => (
            <article key={r.id} className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_rgba(11,36,26,0.06)]">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-forest">{r.author}</p>
                <StarRating value={r.rating} />
              </div>
              <p className="mt-2 text-charcoal/80">{r.comment}</p>
              <p className="mt-3 text-xs text-charcoal/50">{formatDate(r.created_at)}</p>
            </article>
          ))}
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)]" noValidate>
          <h3 className="font-display text-2xl text-forest">Write a review</h3>

          <Field label="Your rating" error={errors.rating?.message}>
            <div className="flex gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  onClick={() => setValue('rating', n, { shouldValidate: true })}
                  className="rounded p-1"
                >
                  <Star className={cn('h-7 w-7 transition-colors', n <= rating ? 'fill-gold text-gold' : 'text-forest/25')} />
                </button>
              ))}
            </div>
          </Field>

          <Field label="Your experience" htmlFor="comment" error={errors.comment?.message}>
            <Textarea id="comment" placeholder={`What made ${name} special?`} {...register('comment')} />
          </Field>

          <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Posting…' : 'Post review'}
          </Button>

          {needsLogin && (
            <p className="text-sm text-charcoal/70">
              <Link href="/dashboard" className="font-semibold text-forest underline">
                Sign in
              </Link>{' '}
              to post a review.
            </p>
          )}
          {notice && (
            <p
              role="status"
              className={cn('text-sm', notice.tone === 'ok' && 'text-tea', notice.tone === 'error' && 'text-red-700', notice.tone === 'info' && 'text-charcoal/70')}
            >
              {notice.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
