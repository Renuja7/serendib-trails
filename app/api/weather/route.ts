import { NextResponse } from 'next/server';
import { getWeather } from '@/lib/weather';

/**
 * GET /api/weather?lat=6.93&lon=79.85
 * The OpenWeather key stays on the server. Coordinates are limited to Sri Lanka
 * so nobody can use this endpoint to burn through your API quota for other places.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get('lat'));
  const lon = Number(searchParams.get('lon'));

  const valid =
    Number.isFinite(lat) && Number.isFinite(lon) && lat >= 5 && lat <= 10.5 && lon >= 79 && lon <= 82.5;
  if (!valid) {
    return NextResponse.json({ error: 'Coordinates must be inside Sri Lanka.' }, { status: 400 });
  }

  // Round to 2 decimals (~1 km) so nearby requests share the same cache entry.
  const weather = await getWeather(Number(lat.toFixed(2)), Number(lon.toFixed(2)));

  return NextResponse.json(weather, {
    headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=300' },
  });
}
