'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';

export interface MapMarker {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  /** Text shown inside the pin, e.g. the stop number on an itinerary. */
  label?: string;
}

export interface MapViewProps {
  markers: MapMarker[];
  activeSlug?: string;
  onSelect?: (slug: string) => void;
  /** Draw a line through the markers in order (itinerary route). */
  route?: boolean;
  center?: [number, number];
  zoom?: number;
  scrollWheelZoom?: boolean;
}

const SRI_LANKA_CENTER: [number, number] = [7.8731, 80.7718];

function pinIcon(active: boolean, label?: string) {
  return L.divIcon({
    className: 'st-pin-wrap',
    html: `<span class="st-pin ${active ? 'st-pin--active' : ''}" style="position:relative">${label ?? ''}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });
}

function FlyTo({ lat, lng }: { lat?: number; lng?: number }) {
  const map = useMap();
  useEffect(() => {
    if (lat !== undefined && lng !== undefined) {
      map.flyTo([lat, lng], Math.max(map.getZoom(), 9), { duration: 0.8 });
    }
  }, [lat, lng, map]);
  return null;
}

function FitBounds({ markers }: { markers: MapMarker[] }) {
  const map = useMap();
  // Depend on coordinates, not array identity, so re-renders don't re-fit the map.
  const key = markers.map((m) => `${m.lat},${m.lng}`).join('|');
  useEffect(() => {
    if (markers.length > 1) {
      map.fitBounds(
        markers.map((m) => [m.lat, m.lng] as [number, number]),
        { padding: [40, 40] },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map]);
  return null;
}

export default function MapView({
  markers,
  activeSlug,
  onSelect,
  route = false,
  center = SRI_LANKA_CENTER,
  zoom = 7,
  scrollWheelZoom = false,
}: MapViewProps) {
  const active = markers.find((m) => m.slug === activeSlug);

  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={scrollWheelZoom} className="relative z-0 h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {route && markers.length > 1 && (
        <Polyline
          positions={markers.map((m) => [m.lat, m.lng] as [number, number])}
          pathOptions={{ color: '#D4A856', weight: 3, dashArray: '6 8' }}
        />
      )}

      {markers.map((m) => (
        <Marker
          key={m.slug}
          position={[m.lat, m.lng]}
          icon={pinIcon(m.slug === activeSlug, m.label)}
          eventHandlers={{ click: () => onSelect?.(m.slug) }}
        >
          <Popup>
            <p className="font-display text-lg text-forest">{m.name}</p>
            <Link href={`/destinations/${m.slug}`} className="text-sm font-semibold text-gold-dark">
              View guide
            </Link>
          </Popup>
        </Marker>
      ))}

      {route && <FitBounds markers={markers} />}
      <FlyTo lat={active?.lat} lng={active?.lng} />
    </MapContainer>
  );
}
