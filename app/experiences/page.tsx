import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { ExperienceCard } from '@/components/home/ExperienceGrid';
import { experiences } from '@/lib/data/experiences';

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Wildlife, beaches, heritage, adventure, food, wellness, tea country and local culture in Sri Lanka.',
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Experiences"
        title="Choose how you want to feel"
        description="Every trip is a mix. Start with the experience that excites you most and we’ll show the places that do it best."
      />
      <section className="section-y bg-cream !pt-12">
        <div className="container-x grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {experiences.map((e) => (
            <ExperienceCard key={e.slug} experience={e} />
          ))}
        </div>
      </section>
    </>
  );
}
