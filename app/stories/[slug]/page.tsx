import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { StoryCard } from '@/components/home/StoryCard';
import { buttonStyles } from '@/components/ui/Button';
import { getStory, stories } from '@/lib/data/stories';
import { formatDate } from '@/lib/utils';

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getStory(params.slug);
  return s ? { title: s.title, description: s.excerpt } : { title: 'Story not found' };
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  const story = getStory(params.slug);
  if (!story) notFound();
  const s = story;
  const related = stories.filter((x) => x.slug !== s.slug).slice(0, 2);

  return (
    <>
      <section className="relative flex min-h-[65svh] items-end overflow-hidden bg-deep">
        <SmartImage src={s.image} alt="" gradient={s.gradient} priority />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-deep/40" />
        <div className="container-x relative z-10 pb-12 pt-40">
          <p className="text-sm font-semibold text-gold">{s.category}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl text-white sm:text-5xl lg:text-6xl">{s.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/75">
            <span>{s.author}</span>
            <span>{formatDate(s.date)}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden /> {s.readTime} min read
            </span>
          </p>
        </div>
      </section>

      <article className="section-y bg-cream">
        <div className="container-x">
          <div className="prose-story mx-auto max-w-2xl">
            <p className="!text-2xl !leading-[1.6] !text-forest">{s.excerpt}</p>
            {s.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="mt-10">
              <Link href="/trip-planner" className={buttonStyles({ variant: 'primary', size: 'md' })}>
                Turn this into a trip
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="section-y bg-sand !py-16">
        <div className="container-x">
          <h2 className="font-display text-3xl text-forest">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <StoryCard key={r.slug} story={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
