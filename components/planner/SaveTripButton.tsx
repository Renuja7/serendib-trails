'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { saveLocalTrip } from '@/lib/storage';
import type { Itinerary } from '@/types';

type Status = 'idle' | 'saving' | 'saved-account' | 'saved-device';

export function SaveTripButton({ itinerary, variant = 'gold' }: { itinerary: Itinerary; variant?: 'gold' | 'primary' }) {
  const [status, setStatus] = useState<Status>('idle');

  async function save() {
    setStatus('saving');
    try {
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          days: itinerary.days,
          budget: itinerary.budget,
          travellers: itinerary.travellers,
          interests: itinerary.interests,
        }),
      });
      if (res.ok) {
        setStatus('saved-account');
        return;
      }
    } catch {
      /* fall through to device storage */
    }
    saveLocalTrip(itinerary);
    setStatus('saved-device');
  }

  const saved = status === 'saved-account' || status === 'saved-device';

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant={variant} size="lg" onClick={save} disabled={status === 'saving' || saved}>
        {saved ? <Check className="h-4 w-4" aria-hidden /> : <Heart className="h-4 w-4" aria-hidden />}
        {saved ? 'Trip saved' : status === 'saving' ? 'Saving…' : 'Save This Trip'}
      </Button>
      {status === 'saved-account' && (
        <p role="status" className="text-sm text-tea">
          Saved to your account. <Link href="/dashboard" className="font-semibold underline">View saved trips</Link>
        </p>
      )}
      {status === 'saved-device' && (
        <p role="status" className="text-sm text-charcoal/70">
          Saved on this device. <Link href="/login?next=/dashboard" className="font-semibold underline">Sign in</Link> to keep it in your account.
        </p>
      )}
    </div>
  );
}
