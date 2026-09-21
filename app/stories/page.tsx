import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { StoriesBrowser } from '@/components/home/StoriesBrowser';
import { stories } from '@/lib/data/stories';

export const metadata: Metadata = {
  title: 'Travel Stories',
  description: 'Practical guides, food notes and local stories from across Sri Lanka.',
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Travel stories"
        title="Notes from the road"
        description="Adventure, culture, food, hidden places, practical tips and local stories."
      />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x">
          <StoriesBrowser stories={stories} />
        </div>
      </section>
    </>
  );
}
