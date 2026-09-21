'use client';

import dynamic from 'next/dynamic';
import type { MapViewProps } from './MapView';

export type { MapMarker } from './MapView';

// Leaflet touches `window`, so the map is loaded on the client only.
const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-sand" aria-label="Loading map" />,
});

/** Size it by wrapping it in an element with a fixed height. */
export function DestinationMap(props: MapViewProps) {
  return <MapView {...props} />;
}
