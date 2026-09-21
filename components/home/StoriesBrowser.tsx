'use client';

import { useState } from 'react';
import { StoryCard } from './StoryCard';
import { STORY_CATEGORIES } from '@/lib/data/stories';
import { cn } from '@/lib/utils';
import type { Story } from '@/types';

export function StoriesBrowser({ stories }: { stories: Story[] }) {
  const [category, setCategory] = useState<string>('All');
  const list = category === 'All' ? stories : stories.filter((s) => s.category === category);
  const [featured, ...rest] = list;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories">
        {['All', ...STORY_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm transition-colors',
              category === c ? 'border-forest bg-forest text-cream' : 'border-forest/20 bg-white text-forest hover:border-forest',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {!featured ? (
        <p className="mt-10 rounded-3xl bg-sand p-10 text-center text-charcoal/70">
          No stories in this category yet. Check back soon or browse all stories.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <StoryCard story={featured} variant="large" />
          </div>
          <div className="grid gap-6 lg:col-span-5">
            {rest.slice(0, 2).map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
          {rest.slice(2).map((s) => (
            <div key={s.slug} className="lg:col-span-4">
              <StoryCard story={s} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
