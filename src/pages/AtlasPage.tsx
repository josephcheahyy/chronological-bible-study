import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Marker,
  Tooltip,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import {
  MapPin,
  Route,
  Layers,
  ArrowRight,
  Compass,
  Navigation,
} from 'lucide-react';
import {
  ERAS,
  ERA_MAP,
  JOURNEYS,
  LOCATIONS,
  LOCATION_MAP,
  getEventsForLocation,
  type Journey,
  type Location,
} from '../data';
import { useStudy } from '../context/StudyContext';

type TileStyle = 'terrain' | 'atlas' | 'satellite';

const TILE_CONFIG: Record<TileStyle, { label: string; url: string; attribution: string }> = {
  terrain: {
    label: 'Physical',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri — US National Park Service',
  },
  atlas: {
    label: 'Topo Atlas',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  satellite: {
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics',
  },
};

function createStepIcon(step: number, color: string) {
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="width:22px;height:22px;border-radius:9999px;background:${color};color:#fff;border:2px solid #fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.35);font-family:JetBrains Mono,monospace;">${step}</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

const MapController: React.FC<{
  flyTarget: { lat: number; lng: number; zoom: number } | null;
}> = ({ flyTarget }) => {
  const map = useMap();
  useEffect(() => {
    if (!flyTarget) return;
    map.flyTo([flyTarget.lat, flyTarget.lng], flyTarget.zoom, { duration: 0.7 });
  }, [flyTarget, map]);
  return null;
};

export const AtlasPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEvent } = useStudy();

  const initialLoc = searchParams.get('loc');
  const [selectedLocId, setSelectedLocId] = useState<string>(
    initialLoc && LOCATION_MAP.has(initialLoc) ? initialLoc : 'loc-moriah-jerusalem',
  );
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [activeJourneyIds, setActiveJourneyIds] = useState<string[]>(['jrn-abraham']);
  const [tileStyle, setTileStyle] = useState<TileStyle>('terrain');
  const [flyTarget, setFlyTarget] = useState<{ lat: number; lng: number; zoom: number } | null>(
    () => {
      const target = initialLoc ? LOCATION_MAP.get(initialLoc) : null;
      return target ? { lat: target.lat, lng: target.lng, zoom: 7 } : null;
    },
  );

  const selectLocation = (loc: Location, zoom = 7) => {
    setSelectedLocId(loc.id);
    setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom });
    searchParams.set('loc', loc.id);
    setSearchParams(searchParams, { replace: true });
  };

  const toggleJourney = (journey: Journey) => {
    setActiveJourneyIds((prev) => {
      const exists = prev.includes(journey.id);
      const next = exists ? prev.filter((id) => id !== journey.id) : [...prev, journey.id];
      if (!exists && journey.waypoints.length > 0) {
        const firstLoc = LOCATION_MAP.get(journey.waypoints[0].locationId);
        if (firstLoc) {
          setFlyTarget({ lat: firstLoc.lat, lng: firstLoc.lng, zoom: 5 });
        }
      }
      return next;
    });
  };

  const visibleLocations = useMemo(() => {
    if (eraFilter === 'all') return LOCATIONS;
    return LOCATIONS.filter((loc) => {
      const evts = getEventsForLocation(loc.id);
      return evts.some((e) => e.eraId === eraFilter);
    });
  }, [eraFilter]);

  const selectedLocation = LOCATION_MAP.get(selectedLocId) ?? LOCATIONS[0];
  const locationEvents = useMemo(
    () => getEventsForLocation(selectedLocation.id),
    [selectedLocation.id],
  );
  const activeJourneys = useMemo(
    () => JOURNEYS.filter((j) => activeJourneyIds.includes(j.id)),
    [activeJourneyIds],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            Interactive Historical Geography
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Biblical Atlas & Mapped Journeys
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Explore {LOCATIONS.length} real-coordinate ancient sites, toggle numbered biblical
            migration routes, and click any pin to inspect every event that unfolded there.
          </p>
        </div>

        {/* Tile style & Era controls */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            aria-label="Filter map pins by Era"
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
          >
            <option value="all">All 14 Eras ({LOCATIONS.length} sites)</option>
            {ERAS.map((era) => (
              <option key={era.id} value={era.id}>
                Era {era.order}: {era.shortName}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-700 dark:bg-stone-900">
            <Layers className="mx-2 h-3.5 w-3.5 text-stone-400" />
            {(Object.keys(TILE_CONFIG) as TileStyle[]).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setTileStyle(style)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  tileStyle === style
                    ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                }`}
              >
                {TILE_CONFIG[style].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Journey Toggle Bar */}
      <div className="rounded-2xl border border-stone-200 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-900/60">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Route className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            Toggle Mapped Journeys ({activeJourneyIds.length} active)
          </span>
          {activeJourneyIds.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveJourneyIds([])}
              className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:hover:text-stone-200"
            >
              Hide Routes
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {JOURNEYS.map((jrn) => {
            const active = activeJourneyIds.includes(jrn.id);
            return (
              <button
                key={jrn.id}
                type="button"
                onClick={() => toggleJourney(jrn)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-stone-200 bg-parchment-50 text-stone-700 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300'
                }`}
                style={active ? { backgroundColor: jrn.color } : undefined}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/80"
                  style={{ backgroundColor: jrn.color }}
                />
                {jrn.name}
                <span className="font-mono text-[10px] opacity-80">{jrn.distanceApprox}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + Location/Journey Inspector Split */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Leaflet Map Canvas */}
        <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-stone-200 shadow-sm dark:border-stone-800">
          <div className="h-[520px] sm:h-[600px] w-full relative">
            <MapContainer
              center={[33.2, 36.2]}
              zoom={5}
              scrollWheelZoom={true}
              className="h-full w-full z-0"
            >
              <TileLayer
                key={tileStyle}
                url={TILE_CONFIG[tileStyle].url}
                attribution={TILE_CONFIG[tileStyle].attribution}
              />
              <MapController flyTarget={flyTarget} />

              {/* Active Journey Polylines & Numbered Waypoint Markers */}
              {activeJourneys.map((journey) => {
                const coords: [number, number][] = journey.waypoints
                  .map((wp) => LOCATION_MAP.get(wp.locationId))
                  .filter((l): l is Location => Boolean(l))
                  .map((l) => [l.lat, l.lng]);

                return (
                  <React.Fragment key={journey.id}>
                    <Polyline
                      positions={coords}
                      pathOptions={{
                        color: journey.color,
                        weight: 3.5,
                        opacity: 0.9,
                        dashArray: '8 6',
                      }}
                    />
                    {journey.waypoints.map((wp) => {
                      const loc = LOCATION_MAP.get(wp.locationId);
                      if (!loc) return null;
                      return (
                        <Marker
                          key={`${journey.id}-${wp.step}`}
                          position={[loc.lat, loc.lng]}
                          icon={createStepIcon(wp.step, journey.color)}
                          eventHandlers={{
                            click: () => selectLocation(loc, 7),
                          }}
                        >
                          <Tooltip direction="top" offset={[0, -10]}>
                            <div className="text-xs">
                              <strong>
                                Step {wp.step}: {wp.label}
                              </strong>
                              <div className="text-[11px] opacity-80">{journey.name}</div>
                            </div>
                          </Tooltip>
                        </Marker>
                      );
                    })}
                  </React.Fragment>
                );
              })}

              {/* Biblical Location Pins */}
              {visibleLocations.map((loc) => {
                const isSelected = loc.id === selectedLocation.id;
                const evts = getEventsForLocation(loc.id);
                const firstEra = evts[0] ? ERA_MAP.get(evts[0].eraId) : null;
                const pinColor = isSelected ? '#D97706' : firstEra?.color ?? '#8B6F47';

                return (
                  <CircleMarker
                    key={loc.id}
                    center={[loc.lat, loc.lng]}
                    radius={isSelected ? 10 : 7}
                    pathOptions={{
                      color: '#ffffff',
                      weight: isSelected ? 3 : 2,
                      fillColor: pinColor,
                      fillOpacity: 0.92,
                    }}
                    eventHandlers={{
                      click: () => selectLocation(loc, 7),
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -6]}>
                      <div className="text-xs">
                        <strong>{loc.ancientName}</strong>
                        <div className="text-[11px] opacity-75">{loc.modernName}</div>
                      </div>
                    </Tooltip>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        {/* Right Side Inspector: Selected Location + Active Journey Waypoints */}
        <aside className="lg:col-span-4 space-y-4 max-h-[600px] overflow-y-auto pr-1">
          {/* Selected Location Dossier Card */}
          <div className="rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900/80">
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                <MapPin className="h-3 w-3" /> {selectedLocation.region}
              </span>
              <span className="font-mono text-[11px] text-stone-400">
                {selectedLocation.lat.toFixed(2)}°N, {selectedLocation.lng.toFixed(2)}°E
              </span>
            </div>

            <h2 className="mt-2.5 font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
              {selectedLocation.ancientName}
            </h2>
            <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Modern site: <strong className="text-stone-700 dark:text-stone-200">{selectedLocation.modernName}</strong>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {selectedLocation.significance}
            </p>

            {/* Biblical events at this location */}
            <div className="mt-4 border-t border-stone-200 pt-3.5 dark:border-stone-800">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Biblical Events Here ({locationEvents.length})
              </div>
              <div className="space-y-1.5">
                {locationEvents.map((evt) => {
                  const era = ERA_MAP.get(evt.eraId);
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => openEvent(evt.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-stone-200 bg-parchment-50/80 px-3 py-2 text-left transition hover:border-amber-600 dark:border-stone-800 dark:bg-stone-950/70 dark:hover:border-amber-500"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                          />
                          <span className="font-mono text-[10px] text-stone-500">
                            #{evt.chronologicalOrder} · {evt.dateLabel}
                          </span>
                        </div>
                        <div className="truncate text-xs font-semibold text-stone-900 dark:text-stone-100">
                          {evt.title}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Journey Step-by-Step Guide */}
          {activeJourneys.map((journey) => (
            <div
              key={journey.id}
              className="rounded-2xl border border-stone-200 bg-white/85 p-4 dark:border-stone-800 dark:bg-stone-900/70"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: journey.color }}
                />
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-parchment-50">
                  {journey.name}
                </h3>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {journey.summary}
              </p>

              <ol className="mt-3 space-y-2">
                {journey.waypoints.map((wp) => {
                  const loc = LOCATION_MAP.get(wp.locationId);
                  return (
                    <li key={`${journey.id}-list-${wp.step}`}>
                      <button
                        type="button"
                        onClick={() => loc && selectLocation(loc, 7)}
                        className="flex w-full items-start gap-2.5 rounded-xl bg-parchment-50 p-2 text-left text-xs transition hover:bg-parchment-200/60 dark:bg-stone-950/70 dark:hover:bg-stone-800"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: journey.color }}
                        >
                          {wp.step}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            {wp.label}
                          </div>
                          <div className="text-[11px] leading-snug text-stone-600 dark:text-stone-400">
                            {wp.note}
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}

          {/* Quick Site Directory */}
          <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <Compass className="h-3.5 w-3.5" /> Quick Jump to Site
              </span>
              <button
                type="button"
                onClick={() => setFlyTarget({ lat: 33.2, lng: 36.2, zoom: 5 })}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:underline dark:text-amber-400"
              >
                <Navigation className="h-3 w-3" /> Reset View
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {visibleLocations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => selectLocation(loc, 7)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                    loc.id === selectedLocation.id
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                      : 'bg-parchment-100 text-stone-700 hover:bg-parchment-200 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  {loc.ancientName.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
