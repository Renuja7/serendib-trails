import type { WeatherData, WeatherDay } from '@/types';

const API = 'https://api.openweathermap.org/data/2.5';

export function demoWeather(): WeatherData {
  const today = new Date();
  const mains = ['Clouds', 'Clear', 'Rain', 'Clouds', 'Clear'];
  const temps = [29, 30, 27, 28, 30];
  const forecast: WeatherDay[] = mains.map((main, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return { date: d.toISOString(), temp: temps[i], main, description: main.toLowerCase() };
  });
  return {
    source: 'demo',
    current: { temp: 28, feelsLike: 31, main: 'Clouds', description: 'partly cloudy', humidity: 76, wind: 11 },
    forecast,
  };
}

interface OwmForecastItem {
  dt: number;
  dt_txt: string;
  main: { temp: number };
  weather: { main: string; description: string }[];
}

/** Fetches weather server-side so the API key never reaches the browser. Falls back to demo data. */
export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) return demoWeather();

  try {
    const query = `lat=${lat}&lon=${lon}&units=metric&appid=${key}`;
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`${API}/weather?${query}`, { next: { revalidate: 900 } }),
      fetch(`${API}/forecast?${query}`, { next: { revalidate: 900 } }),
    ]);
    if (!currentRes.ok || !forecastRes.ok) return demoWeather();

    const current = await currentRes.json();
    const forecastJson = (await forecastRes.json()) as { list: OwmForecastItem[] };

    // Pick the entry closest to midday for each of the next five days.
    const byDay = new Map<string, OwmForecastItem>();
    const todayKey = new Date().toISOString().slice(0, 10);
    for (const item of forecastJson.list) {
      const day = item.dt_txt.slice(0, 10);
      if (day === todayKey) continue;
      const hour = Number(item.dt_txt.slice(11, 13));
      const existing = byDay.get(day);
      if (!existing || Math.abs(hour - 12) < Math.abs(Number(existing.dt_txt.slice(11, 13)) - 12)) {
        byDay.set(day, item);
      }
    }

    const forecast: WeatherDay[] = Array.from(byDay.values())
      .slice(0, 5)
      .map((item) => ({
        date: item.dt_txt.replace(' ', 'T') + 'Z',
        temp: Math.round(item.main.temp),
        main: item.weather[0]?.main ?? 'Clear',
        description: item.weather[0]?.description ?? '',
      }));

    return {
      source: 'live',
      current: {
        temp: Math.round(current.main.temp),
        feelsLike: Math.round(current.main.feels_like),
        main: current.weather?.[0]?.main ?? 'Clear',
        description: current.weather?.[0]?.description ?? '',
        humidity: current.main.humidity,
        wind: Math.round((current.wind?.speed ?? 0) * 3.6),
      },
      forecast,
    };
  } catch {
    return demoWeather();
  }
}
