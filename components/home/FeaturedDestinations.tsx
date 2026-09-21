'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DestinationCard } from '@/components/destinations/DestinationCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Destination } from '@/types';

export function FeaturedDestinations({ destinations }: { destinations: Destination[] }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = (s: SwiperType) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  const featured = [...destinations].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <section className="section-y overflow-hidden bg-cream">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured destinations"
            title="Places travellers rate highest"
            description="Save your favourites with the heart - they’ll be waiting in your dashboard."
          />
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => swiper?.slidePrev()}
              disabled={atStart}
              aria-label="Previous destinations"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-forest hover:text-cream disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-forest"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => swiper?.slideNext()}
              disabled={atEnd}
              aria-label="Next destinations"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-forest hover:text-cream disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-forest"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(s) => {
            setSwiper(s);
            sync(s);
          }}
          onSlideChange={sync}
          onResize={sync}
          grabCursor
          spaceBetween={24}
          slidesPerView={1.15}
          breakpoints={{ 640: { slidesPerView: 2.15 }, 1024: { slidesPerView: 3.15 }, 1280: { slidesPerView: 3.6 } }}
          className="mt-12 !overflow-visible"
        >
          {featured.map((d) => (
            <SwiperSlide key={d.slug} className="!h-auto">
              <DestinationCard destination={d} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
