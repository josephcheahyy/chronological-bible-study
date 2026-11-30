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
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Route,
  Layers,
  ArrowRight,
  Compass,
  Navigation,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  BookOpen,
  X,
} from 'lucide-react';
import {
  ERAS,
  ERA_MAP,
  EVENT_MEDIA,
  JOURNEYS,
  JOURNEY_MAP,
  LOCATIONS,
  LOCATION_MAP,
  getEventsForLocation,
  type Journey,
  type Location,
} from '../data';
import { useStudy } from '../context/StudyContext';
import { HistoricalMedia } from '../components/HistoricalMedia';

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

function createStepIcon(step: number, color: string, isActive: boolean) {
  if (isActive) {
    return L.divIcon({
      className: 'custom-map-pin',
      html: `<div class="atlas-beacon-wrap">
        <span class="atlas-beacon-ring" style="background:${color};"></span>
        <div style="position:relative;z-index:2;width:26px;height:26px;border-radius:9999px;background:${color};color:#fff;border:2.5px solid #fef3c7;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 14px ${color};font-family:JetBrains Mono,monospace;">${step}</div>
      </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
  }

  return L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="width:22px;height:22px;border-radius:9999px;background:${color};color:#fff;border:2px solid #fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.35);font-family:JetBrains Mono,monospace;">${step}</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function haversineKm(a: Location, b: Location): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
}

const MapController: React.FC<{
  flyTarget: { lat: number; lng: number; zoom: number } | null;
}> = ({ flyTarget }) => {
  const map = useMap();
  useEffect(() => {
    if (!flyTarget) return;
    map.flyTo([flyTarget.lat, flyTarget.lng], flyTarget.zoom, { duration: 0.9 });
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

  // Cinematic "Play Journey" state
  const [cinemaJourneyId, setCinemaJourneyId] = useState<string>('jrn-abraham');
  const [cinemaStepIdx, setCinemaStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 2>(1);
  const [showFloatingStory, setShowFloatingStory] = useState<boolean>(false);

  const cinemaJourney = JOURNEY_MAP.get(cinemaJourneyId) ?? JOURNEYS[0];
  const currentWaypoint = cinemaJourney.waypoints[cinemaStepIdx] ?? cinemaJourney.waypoints[0];
  const currentWaypointLoc = LOCATION_MAP.get(currentWaypoint.locationId) ?? LOCATIONS[0];

  const cumulativeDistanceKm = useMemo(() => {
    let total = 0;
    for (let i = 1; i <= cinemaStepIdx; i++) {
      const prevLoc = LOCATION_MAP.get(cinemaJourney.waypoints[i - 1]?.locationId ?? '');
      const currLoc = LOCATION_MAP.get(cinemaJourney.waypoints[i]?.locationId ?? '');
      if (prevLoc && currLoc) {
        total += haversineKm(prevLoc, currLoc);
      }
    }
    return total;
  }, [cinemaJourney, cinemaStepIdx]);

  const jumpToCinemaStep = (idx: number, journeyObj: Journey = cinemaJourney) => {
    const clamped = Math.max(0, Math.min(idx, journeyObj.waypoints.length - 1));
    setCinemaStepIdx(clamped);
    setShowFloatingStory(true);
    if (!activeJourneyIds.includes(journeyObj.id)) {
      setActiveJourneyIds((prev) => [...prev, journeyObj.id]);
    }
    const loc = LOCATION_MAP.get(journeyObj.waypoints[clamped].locationId);
    if (loc) {
      setSelectedLocId(loc.id);
      setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom: 6 });
    }
  };

  // Auto-advance timer during Play Journey mode
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = playbackSpeed === 2 ? 2400 : 4400;
    const timer = window.setInterval(() => {
      setCinemaStepIdx((prev) => {
        const nextIdx = prev + 1;
        if (nextIdx >= cinemaJourney.waypoints.length) {
          setIsPlaying(false);
          return prev;
        }
        const loc = LOCATION_MAP.get(cinemaJourney.waypoints[nextIdx].locationId);
        if (loc) {
          setSelectedLocId(loc.id);
          setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom: 6 });
        }
        return nextIdx;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed, cinemaJourney]);

  const handleStartOrTogglePlay = () => {
    if (!isPlaying) {
      setShowFloatingStory(true);
      if (!activeJourneyIds.includes(cinemaJourney.id)) {
        setActiveJourneyIds((prev) => [...prev, cinemaJourney.id]);
      }
      const startIdx =
        cinemaStepIdx >= cinemaJourney.waypoints.length - 1 ? 0 : cinemaStepIdx;
      setCinemaStepIdx(startIdx);
      const loc = LOCATION_MAP.get(cinemaJourney.waypoints[startIdx].locationId);
      if (loc) {
        setSelectedLocId(loc.id);
        setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom: 6 });
      }
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleSelectCinemaJourney = (journeyId: string) => {
    const target = JOURNEY_MAP.get(journeyId);
    if (!target) return;
    setIsPlaying(false);
    setCinemaJourneyId(journeyId);
    setCinemaStepIdx(0);
    setShowFloatingStory(true);
    if (!activeJourneyIds.includes(journeyId)) {
      setActiveJourneyIds((prev) => [...prev, journeyId]);
    }
    const loc = LOCATION_MAP.get(target.waypoints[0].locationId);
    if (loc) {
      setSelectedLocId(loc.id);
      setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom: 6 });
    }
  };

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
        setCinemaJourneyId(journey.id);
        setCinemaStepIdx(0);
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

  // Best event to open from the floating Journey Story Card
  const currentWaypointEvents = useMemo(
    () => getEventsForLocation(currentWaypointLoc.id),
    [currentWaypointLoc.id],
  );
  const featuredStoryEvent =
    currentWaypointEvents.find((e) => e.eraId === cinemaJourney.eraId) ??
    currentWaypointEvents[0] ??
    null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            Interactive Historical Geography
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Biblical Atlas & Playable Journeys
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Explore {LOCATIONS.length} real-coordinate ancient sites or hit{' '}
            <strong>Play Journey</strong> to fly step-by-step along Abraham’s, Moses’, Exile, and
            Paul’s routes.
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

      {/* Cinematic "Play Journey" Control Bar */}
      <div className="rounded-2xl border border-amber-300/70 bg-gradient-to-r from-parchment-100 via-white to-amber-50/60 p-4 shadow-sm dark:border-amber-800/50 dark:from-stone-900 dark:via-stone-925 dark:to-amber-950/20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStartOrTogglePlay}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-parchment-50 shadow-sm transition hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" /> Pause Journey
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" /> Play Journey
                </>
              )}
            </button>

            <select
              value={cinemaJourneyId}
              onChange={(e) => handleSelectCinemaJourney(e.target.value)}
              aria-label="Select Journey to Play"
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            >
              {JOURNEYS.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.name} ({j.waypoints.length} stops)
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-700 dark:bg-stone-950">
              <button
                type="button"
                disabled={cinemaStepIdx <= 0}
                onClick={() => {
                  setIsPlaying(false);
                  jumpToCinemaStep(cinemaStepIdx - 1);
                }}
                aria-label="Previous waypoint"
                className="rounded-lg p-1.5 text-stone-700 hover:bg-stone-100 disabled:opacity-35 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                Step {cinemaStepIdx + 1}/{cinemaJourney.waypoints.length}
              </span>
              <button
                type="button"
                disabled={cinemaStepIdx >= cinemaJourney.waypoints.length - 1}
                onClick={() => {
                  setIsPlaying(false);
                  jumpToCinemaStep(cinemaStepIdx + 1);
                }}
                aria-label="Next waypoint"
                className="rounded-lg p-1.5 text-stone-700 hover:bg-stone-100 disabled:opacity-35 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-700 dark:bg-stone-950">
              {([1, 2] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-bold transition ${
                    playbackSpeed === spd
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clickable Journey Scrubber Track */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {cinemaJourney.waypoints.map((wp, idx) => {
            const reached = idx <= cinemaStepIdx && showFloatingStory;
            const current = idx === cinemaStepIdx && showFloatingStory;
            return (
              <button
                key={`${cinemaJourney.id}-scrub-${wp.step}`}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  jumpToCinemaStep(idx);
                }}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                  current
                    ? 'border-transparent text-white shadow-sm'
                    : reached
                    ? 'border-amber-400/70 bg-amber-100/70 text-stone-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100'
                    : 'border-stone-200 bg-white/80 text-stone-600 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400'
                }`}
                style={current ? { backgroundColor: cinemaJourney.color } : undefined}
              >
                <span className="font-mono text-[10px] font-bold">{wp.step}.</span>
                <span>{wp.label.split('(')[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-Route Toggle Strip */}
      <div className="rounded-2xl border border-stone-200 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-900/60">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Route className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            Visible Route Layers ({activeJourneyIds.length} active)
          </span>
          {activeJourneyIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setShowFloatingStory(false);
                setActiveJourneyIds([]);
              }}
              className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:hover:text-stone-200"
            >
              Hide All Routes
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
        {/* Leaflet Map Canvas + Responsive Journey Story Card (docked below on phone, floating on PC) */}
        <div className="min-w-0 lg:col-span-8 space-y-3">
          <div className="relative overflow-hidden rounded-2xl border border-stone-200 shadow-sm dark:border-stone-800">
            <div className="relative h-[52dvh] min-h-[340px] lg:h-[620px] w-full">
            <MapContainer
              center={[33.2, 36.2]}
              zoom={5}
              scrollWheelZoom={true}
              className="z-0 h-full w-full"
            >
              <TileLayer
                key={tileStyle}
                url={TILE_CONFIG[tileStyle].url}
                attribution={TILE_CONFIG[tileStyle].attribution}
              />
              <MapController flyTarget={flyTarget} />

              {/* Active Journey Polylines & Numbered Waypoints */}
              {activeJourneys.map((journey) => {
                const coords: [number, number][] = journey.waypoints
                  .map((wp) => LOCATION_MAP.get(wp.locationId))
                  .filter((l): l is Location => Boolean(l))
                  .map((l) => [l.lat, l.lng]);

                const isCinemaTrack = showFloatingStory && journey.id === cinemaJourney.id;
                const traversedCoords = isCinemaTrack
                  ? coords.slice(0, cinemaStepIdx + 1)
                  : [];

                return (
                  <React.Fragment key={journey.id}>
                    {/* Base dashed route */}
                    <Polyline
                      positions={coords}
                      pathOptions={{
                        color: journey.color,
                        weight: 3,
                        opacity: isCinemaTrack ? 0.45 : 0.85,
                        dashArray: '8 6',
                      }}
                    />

                    {/* Progressive glowing completed leg during Play Journey */}
                    {traversedCoords.length >= 2 && (
                      <>
                        <Polyline
                          positions={traversedCoords}
                          pathOptions={{
                            color: '#fef3c7',
                            weight: 8,
                            opacity: 0.45,
                          }}
                        />
                        <Polyline
                          positions={traversedCoords}
                          pathOptions={{
                            color: journey.color,
                            weight: 4.5,
                            opacity: 1,
                          }}
                        />
                      </>
                    )}

                    {journey.waypoints.map((wp, idx) => {
                      const loc = LOCATION_MAP.get(wp.locationId);
                      if (!loc) return null;
                      const isActiveBeacon = isCinemaTrack && idx === cinemaStepIdx;
                      return (
                        <Marker
                          key={`${journey.id}-${wp.step}`}
                          position={[loc.lat, loc.lng]}
                          icon={createStepIcon(wp.step, journey.color, isActiveBeacon)}
                          eventHandlers={{
                            click: () => {
                              if (journey.id === cinemaJourney.id) {
                                setIsPlaying(false);
                                jumpToCinemaStep(idx, journey);
                              } else {
                                selectLocation(loc, 7);
                              }
                            },
                          }}
                        >
                          <Tooltip direction="top" offset={[0, -12]}>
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

            {/* Desktop Floating Live Journey Story Card (overlaid cleanly on lg: only) */}
            <AnimatePresence>
              {showFloatingStory && (
                <motion.div
                  key={`pc-${cinemaJourney.id}-${cinemaStepIdx}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 18 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-auto hidden lg:block absolute bottom-3 left-3 w-[430px] z-[400] overflow-hidden rounded-2xl border border-stone-200/90 bg-parchment-50/95 shadow-2xl backdrop-blur-md dark:border-stone-700 dark:bg-stone-925/95"
                >
                  <div className="grid grid-cols-12">
                    <div className="col-span-4">
                      <HistoricalMedia
                        wikiTitle={
                          featuredStoryEvent
                            ? EVENT_MEDIA[featuredStoryEvent.id]?.wikiTitle
                            : undefined
                        }
                        fallbackMotif={featuredStoryEvent?.illustrationMotif ?? 'tent-journey'}
                        eraColor={cinemaJourney.color}
                        aspectClass="h-full min-h-[136px]"
                      />
                    </div>
                    <div className="col-span-8 p-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                            style={{ backgroundColor: cinemaJourney.color }}
                          >
                            STEP {currentWaypoint.step} OF {cinemaJourney.waypoints.length}
                          </span>
                          <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                            ~{cumulativeDistanceKm} km traveled
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setShowFloatingStory(false);
                          }}
                          aria-label="Close live story card"
                          className="rounded p-0.5 text-stone-400 hover:bg-stone-200/70 hover:text-stone-800 dark:hover:bg-stone-800"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div>
                        <h3 className="font-serif text-lg font-bold leading-tight text-stone-900 dark:text-parchment-50">
                          {currentWaypoint.label}
                        </h3>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400">
                          Modern: {currentWaypointLoc.modernName}
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                        {currentWaypoint.note}
                      </p>

                      {featuredStoryEvent && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            openEvent(featuredStoryEvent.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-[11px] font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
                        >
                          <BookOpen className="h-3 w-3" /> Open Full Event & Scripture
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </div>

          {/* Mobile / Tablet Docked Journey Story Card (never covers map pins or zoom buttons) */}
          <AnimatePresence>
            {showFloatingStory && (
              <motion.div
                key={`mob-${cinemaJourney.id}-${cinemaStepIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="lg:hidden overflow-hidden rounded-2xl border border-amber-400/70 bg-white/95 p-4 shadow-md space-y-2.5 dark:border-amber-700/70 dark:bg-stone-900/95"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: cinemaJourney.color }}
                    >
                      STEP {currentWaypoint.step} OF {cinemaJourney.waypoints.length}
                    </span>
                    <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                      ~{cumulativeDistanceKm} km traveled
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setShowFloatingStory(false);
                    }}
                    aria-label="Close mobile story card"
                    className="rounded p-1 text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-parchment-50">
                    {currentWaypoint.label}
                  </h3>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Modern: {currentWaypointLoc.modernName}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  {currentWaypoint.note}
                </p>

                {featuredStoryEvent && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      openEvent(featuredStoryEvent.id);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Open Full Event & Scripture
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Inspector: Selected Location + Active Journey Waypoints */}
        <aside className="min-w-0 lg:col-span-4 space-y-4 lg:max-h-[620px] lg:overflow-y-auto lg:pr-1">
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
              Modern site:{' '}
              <strong className="text-stone-700 dark:text-stone-200">
                {selectedLocation.modernName}
              </strong>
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
                            className="h-2 w-2 shrink-0 rounded-full"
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
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: journey.color }}
                  />
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-parchment-50">
                    {journey.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCinemaJourney(journey.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-parchment-100 px-2 py-1 text-[10px] font-bold text-stone-800 hover:bg-amber-100 dark:bg-stone-800 dark:text-amber-300"
                >
                  <Play className="h-2.5 w-2.5 fill-current" /> Play
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {journey.summary}
              </p>

              <ol className="mt-3 space-y-2">
                {journey.waypoints.map((wp, idx) => {
                  const loc = LOCATION_MAP.get(wp.locationId);
                  return (
                    <li key={`${journey.id}-list-${wp.step}`}>
                      <button
                        type="button"
                        onClick={() => {
                          if (journey.id === cinemaJourney.id) {
                            setIsPlaying(false);
                            jumpToCinemaStep(idx, journey);
                          } else if (loc) {
                            selectLocation(loc, 7);
                          }
                        }}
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
