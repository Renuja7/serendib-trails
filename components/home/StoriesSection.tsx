import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { StoryCard } from './StoryCard';
import { stories } from '@/lib/data/stories';

export function StoriesSection() {
  const [featured, ...rest] = stories;
  return (
    <section className="section-y bg-sand">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Travel stories"
            title="Notes from the road"
            description="Practical guides and local stories to help you go deeper."
          />
          <Link href="/stories" className={buttonStyles({ variant: 'outline', size: 'md', className: 'self-start sm:self-auto' })}>
            All stories
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <StoryCard story={featured} variant="large" />
          </div>
          <div className="grid gap-6 lg:col-span-5">
            {rest.slice(0, 2).map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
