'use client';

import { useEffect, useState } from 'react';
import { Cloud, CloudFog, CloudLightning, CloudRain, Droplets, Snowflake, Sun, Wind } from 'lucide-react';
import type { WeatherData } from '@/types';
import { cn } from '@/lib/utils';

export function WeatherIcon({ main, className }: { main: string; className?: string }) {
  const m = main.toLowerCase();
  if (m.includes('thunder')) return <CloudLightning className={className} aria-hidden />;
  if (m.includes('rain') || m.includes('drizzle')) return <CloudRain className={className} aria-hidden />;
  if (m.includes('snow')) return <Snowflake className={className} aria-hidden />;
  if (['mist', 'fog', 'haze', 'smoke'].some((k) => m.includes(k))) return <CloudFog className={className} aria-hidden />;
  if (m.includes('cloud')) return <Cloud className={className} aria-hidden />;
  return <Sun className={className} aria-hidden />;
}

function useWeather(lat: number, lng: number) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setData(null);
    setError(false);
    fetch(`/api/weather?lat=${lat}&lon=${lng}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('weather failed'))))
      .then((json: WeatherData) => setData(json))
      .catch((e) => {
        if (e?.name !== 'AbortError') setError(true);
      });
    return () => controller.abort();
  }, [lat, lng]);

  return { data, error };
}

/** Compact inline weather for use on dark photo overlays. */
export function WeatherInline({ lat, lng }: { lat: number; lng: number }) {
  const { data, error } = useWeather(lat, lng);
  if (error) return <span className="text-sm text-white/70">Weather unavailable</span>;
  if (!data) return <span className="text-sm text-white/70">Loading weather…</span>;
  return (
    <span className="inline-flex items-center gap-2 text-sm text-white">
      <WeatherIcon main={data.current.main} className="h-5 w-5 text-gold" />
      <span className="font-semibold">{data.current.temp}°C</span>
      <span className="capitalize text-white/75">{data.current.description}</span>
    </span>
  );
}

/** Full weather card with humidity, wind and a five-day forecast. */
export function WeatherCard({ lat, lng, name, className }: { lat: number; lng: number; name: string; className?: string }) {
  const { data, error } = useWeather(lat, lng);

  return (
    <section className={cn('rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(11,36,26,0.08)]', className)} aria-label={`Weather in ${name}`}>
      <h3 className="font-display text-2xl text-forest">Weather in {name}</h3>

      {error && <p className="mt-4 text-sm text-charcoal/60">Weather is unavailable right now. Please try again later.</p>}
      {!data && !error && <div className="mt-4 h-32 animate-pulse rounded-2xl bg-sand" />}

      {data && (
        <>
          <div className="mt-5 flex items-center gap-5">
            <WeatherIcon main={data.current.main} className="h-14 w-14 text-gold-dark" />
            <div>
              <p className="font-display text-5xl text-forest">{data.current.temp}°C</p>
              <p className="text-sm capitalize text-charcoal/65">
                {data.current.description} · feels like {data.current.feelsLike}°
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 rounded-xl bg-sand px-3 py-2.5">
              <Droplets className="h-4 w-4 text-tea" aria-hidden />
              <dt className="sr-only">Humidity</dt>
              <dd>{data.current.humidity}% humidity</dd>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-sand px-3 py-2.5">
              <Wind className="h-4 w-4 text-tea" aria-hidden />
              <dt className="sr-only">Wind</dt>
              <dd>{data.current.wind} km/h wind</dd>
            </div>
          </dl>

          {data.forecast.length > 0 && (
            <ul className="mt-5 grid grid-cols-5 gap-2 text-center">
              {data.forecast.map((day) => (
                <li key={day.date} className="rounded-xl border border-forest/10 px-1 py-3">
                  <p className="text-xs font-medium text-charcoal/60">
                    {new Date(day.date).toLocaleDateString('en-GB', { weekday: 'short' })}
                  </p>
                  <WeatherIcon main={day.main} className="mx-auto my-2 h-5 w-5 text-tea" />
                  <p className="text-sm font-semibold text-forest">{day.temp}°</p>
                </li>
              ))}
            </ul>
          )}

          {data.source === 'demo' && (
            <p className="mt-4 text-xs text-charcoal/50">
              Showing sample data. Add an OpenWeather API key to see live conditions.
            </p>
          )}
        </>
      )}
    </section>
  );
}
