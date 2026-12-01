'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Flower2,
  Gem,
  Heart,
  Landmark,
  Loader2,
  Mountain,
  PartyPopper,
  PawPrint,
  User,
  Users,
  Utensils,
  Wallet,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/Button';
import { ItineraryView } from './ItineraryView';
import { SaveTripButton } from './SaveTripButton';
import {
  BUDGETS,
  BUDGET_LABELS,
  DURATIONS,
  INTERESTS,
  INTEREST_LABELS,
  TRAVELLER_LABELS,
  TRAVELLER_TYPES,
  type InterestKey,
} from '@/lib/constants';
import { plannerSchema, type PlannerValues } from '@/lib/validations';
import { cn, itineraryHref } from '@/lib/utils';
import type { Itinerary } from '@/types';
import { generateItinerary } from '@/lib/trip-generator';
import { destinations as staticDestinations } from '@/lib/data/destinations';

const STEPS = [
  { key: 'days', title: 'How long is your trip?', hint: 'Pick the number of days you can spend on the island.' },
  { key: 'budget', title: 'What’s your budget?', hint: 'This sets the style of stays and the cost estimate.' },
  { key: 'interests', title: 'What do you love?', hint: 'Choose as many as you like - we’ll match places to them.' },
  { key: 'travellers', title: 'Who’s travelling?', hint: 'Helps us pitch the pace and the tone.' },
] as const;

const INTEREST_ICONS: Record<InterestKey, LucideIcon> = {
  beaches: Waves,
  wildlife: PawPrint,
  heritage: Landmark,
  hiking: Mountain,
  food: Utensils,
  wellness: Flower2,
};
const BUDGET_ICONS = { budget: Wallet, comfort: BedDouble, luxury: Gem } as const;
const TRAVELLER_ICONS = { solo: User, couple: Heart, family: Users, friends: PartyPopper } as const;

function Option({
  selected,
  onClick,
  icon: Icon,
  label,
  hint,
  role = 'radio',
}: {
  selected: boolean;
  onClick: () => void;
  icon?: LucideIcon;
  label: string;
  hint?: string;
  role?: 'radio' | 'checkbox';
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'relative flex items-center gap-4 rounded-2xl border-2 p-5 text-left transition-all',
        selected ? 'border-forest bg-forest text-cream shadow-lg' : 'border-forest/15 bg-white text-forest hover:border-forest/50',
      )}
    >
      {Icon && <Icon className={cn('h-6 w-6 shrink-0', selected ? 'text-gold' : 'text-tea')} aria-hidden />}
      <span className="flex-1">
        <span className="block font-semibold">{label}</span>
        {hint && <span className={cn('mt-0.5 block text-xs', selected ? 'text-cream/70' : 'text-charcoal/55')}>{hint}</span>}
      </span>
      {selected && <Check className="h-5 w-5 text-gold" aria-hidden />}
    </button>
  );
}

export function TripPlanner({ defaultInterests = [] }: { defaultInterests?: InterestKey[] }) {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<PlannerValues>({
    resolver: zodResolver(plannerSchema),
    defaultValues: { days: 5, budget: 'comfort', interests: defaultInterests, travellers: 'couple' },
  });
  const values = form.watch();
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function set<K extends keyof PlannerValues>(key: K, value: PlannerValues[K]) {
    // Cast keeps TypeScript happy with react-hook-form's generic Path types.
    form.setValue(key as Path<PlannerValues>, value as never, { shouldValidate: true });
  }

  function toggleInterest(key: InterestKey) {
    const list = form.getValues('interests');
    set('interests', list.includes(key) ? list.filter((i) => i !== key) : [...list, key]);
  }

  async function next() {
    const valid = await form.trigger(current.key);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  const generate = form.handleSubmit(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = plannerSchema.safeParse(data);
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? 'Invalid trip details.');
      setResult(generateItinerary(parsed.data, staticDestinations));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  });

  /* ---------- Result ---------- */
  if (result) {
    return (
      <div>
        <h2 className="font-display text-4xl text-forest sm:text-5xl">{result.title}</h2>
        <div className="mt-8">
          <ItineraryView itinerary={result} compact />
        </div>
        <div className="mt-10 flex flex-wrap items-start gap-4">
          <SaveTripButton itinerary={result} />
          <Link href={itineraryHref(result)} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
            View Full Itinerary
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => {
              setResult(null);
              setStep(0);
            }}
          >
            Start over
          </Button>
        </div>
      </div>
    );
  }

  /* ---------- Steps ---------- */
  return (
    <div className="mx-auto max-w-3xl">
      <ol className="flex items-center gap-2" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s.key} className="flex-1">
            <div className={cn('h-1.5 rounded-full transition-colors', i <= step ? 'bg-gold' : 'bg-forest/15')} />
            <p className={cn('mt-2 hidden text-xs sm:block', i === step ? 'font-semibold text-forest' : 'text-charcoal/50')}>
              Step {i + 1}
            </p>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
          className="mt-8"
        >
          <h2 className="font-display text-3xl text-forest sm:text-4xl">{current.title}</h2>
          <p className="mt-2 text-charcoal/65">{current.hint}</p>

          <div className="mt-8">
            {current.key === 'days' && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" role="radiogroup" aria-label="Trip length">
                {DURATIONS.map((d) => (
                  <Option key={d} selected={values.days === d} onClick={() => set('days', d)} label={`${d} Days`} />
                ))}
              </div>
            )}

            {current.key === 'budget' && (
              <div className="grid gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Budget">
                {BUDGETS.map((b) => (
                  <Option
                    key={b}
                    selected={values.budget === b}
                    onClick={() => set('budget', b)}
                    icon={BUDGET_ICONS[b]}
                    label={BUDGET_LABELS[b].label}
                    hint={BUDGET_LABELS[b].hint}
                  />
                ))}
              </div>
            )}

            {current.key === 'interests' && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-label="Interests">
                {INTERESTS.map((i) => (
                  <Option
                    key={i}
                    role="checkbox"
                    selected={values.interests.includes(i)}
                    onClick={() => toggleInterest(i)}
                    icon={INTEREST_ICONS[i]}
                    label={INTEREST_LABELS[i]}
                  />
                ))}
              </div>
            )}

            {current.key === 'travellers' && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" role="radiogroup" aria-label="Travellers">
                {TRAVELLER_TYPES.map((t) => (
                  <Option
                    key={t}
                    selected={values.travellers === t}
                    onClick={() => set('travellers', t)}
                    icon={TRAVELLER_ICONS[t]}
                    label={TRAVELLER_LABELS[t]}
                  />
                ))}
              </div>
            )}

            {form.formState.errors[current.key] && (
              <p role="alert" className="mt-4 text-sm text-red-700">
                {form.formState.errors[current.key]?.message as string}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">
          {error}
        </p>
      )}

      <div className="mt-10 flex items-center justify-between">
        <Button variant="ghost" size="lg" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </Button>

        {isLast ? (
          <Button variant="gold" size="lg" onClick={generate} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {loading ? 'Building your journey…' : 'Build my journey'}
          </Button>
        ) : (
          <Button variant="primary" size="lg" onClick={next}>
            Next
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Button>
        )}
      </div>
    </div>
  );
}
