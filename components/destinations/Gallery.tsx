'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { SmartImage } from '@/components/ui/SmartImage';

const TINTS = [
  'linear-gradient(140deg,#12372A 0%,#3A5A40 100%)',
  'linear-gradient(140deg,#3A5A40 0%,#a9b58a 100%)',
  'linear-gradient(140deg,#0B241A 0%,#8a6a2a 100%)',
  'linear-gradient(140deg,#1f4a3a 0%,#D4A856 100%)',
];

export function Gallery({ images, name }: { images: string[]; name: string }) {
  if (images.length === 0) return null;
  return (
    <Swiper
      grabCursor
      spaceBetween={16}
      slidesPerView={1.15}
      breakpoints={{ 640: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3.1 } }}
      className="!overflow-visible"
    >
      {images.map((src, i) => (
        <SwiperSlide key={src}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <SmartImage src={src} alt={`${name} photo ${i + 1}`} gradient={TINTS[i % TINTS.length]} sizes="(min-width:1024px) 30vw, 80vw" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
