import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StaysBrowser } from '@/components/stays/StaysBrowser';

export const metadata: Metadata = {
  title: 'Hotels and Stays',
  description: 'Guesthouses, boutique hotels and villas across Sri Lanka.',
};

export default function StaysPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-cream" />}>
      <StaysBrowser />
    </Suspense>
  );
}
