import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import type { LatLngBoundsExpression } from 'leaflet';
import type { Location } from '../data';

interface MiniMapProps {
  locations: Location[];
  color: string;
}

const FitBoundsController: React.FC<{ locations: Location[] }> = ({ locations }) => {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 0) return;
    if (locations.length === 1) {
      map.setView([locations[0].lat, locations[0].lng], 6, { animate: false });
    } else {
      const bounds: LatLngBoundsExpression = locations.map((l) => [l.lat, l.lng]);
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 7, animate: false });
    }
  }, [locations, map]);

  return null;
};

export const MiniMap: React.FC<MiniMapProps> = ({ locations, color }) => {
  if (locations.length === 0) return null;

  const center: [number, number] = [locations[0].lat, locations[0].lng];
  const tileUrl =
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';

  return (
    <div className="h-44 w-full overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800">
      <MapContainer
        center={center}
        zoom={6}
        scrollWheelZoom={false}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full z-0"
      >
        <TileLayer url={tileUrl} />
        <FitBoundsController locations={locations} />
        {locations.map((loc) => (
          <CircleMarker
            key={loc.id}
            center={[loc.lat, loc.lng]}
            radius={7}
            pathOptions={{
              color: '#ffffff',
              weight: 2,
              fillColor: color,
              fillOpacity: 0.92,
            }}
          >
            <Tooltip direction="top" offset={[0, -6]} permanent={locations.length <= 2}>
              <span className="text-xs font-semibold">{loc.ancientName}</span>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};
