'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { MapPin, BookOpen, Search, X } from 'lucide-react';
import { destinations } from '@/lib/data/destinations';
import { stories } from '@/lib/data/stories';
import { experiences } from '@/lib/data/experiences';

interface Result {
  href: string;
  title: string;
  type: 'Destination' | 'Experience' | 'Story';
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return [
      ...destinations
        .filter((d) => `${d.name} ${d.province} ${d.categories.join(' ')}`.toLowerCase().includes(q))
        .map((d) => ({ href: `/destinations/${d.slug}`, title: d.name, type: 'Destination' as const })),
      ...experiences
        .filter((e) => `${e.title} ${e.tagline}`.toLowerCase().includes(q))
        .map((e) => ({ href: `/experiences/${e.slug}`, title: e.title, type: 'Experience' as const })),
      ...stories
        .filter((s) => `${s.title} ${s.category}`.toLowerCase().includes(q))
        .map((s) => ({ href: `/stories/${s.slug}`, title: s.title, type: 'Story' as const })),
    ].slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-deep/70 px-4 pt-24 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-forest/10 px-5">
          <Search className="h-5 w-5 text-forest/60" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations, experiences and stories"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-charcoal/40"
          />
          <button onClick={onClose} aria-label="Close search" className="rounded-full p-2 text-forest/60 hover:bg-sand">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <p className="px-3 py-6 text-sm text-charcoal/60">Type at least two letters, for example “Ella” or “beach”.</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-sm text-charcoal/60">No matches for “{query}”. Try a place name or an activity.</p>
          ) : (
            results.map((r) => (
              <Link
                key={`${r.type}-${r.href}`}
                href={r.href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-sand"
              >
                {r.type === 'Story' ? (
                  <BookOpen className="h-4 w-4 text-gold-dark" aria-hidden />
                ) : (
                  <MapPin className="h-4 w-4 text-gold-dark" aria-hidden />
                )}
                <span className="flex-1 text-sm font-medium text-forest">{r.title}</span>
                <span className="text-xs text-charcoal/50">{r.type}</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
