import React, { useEffect, useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import type { IllustrationMotif } from '../data';
import { fetchWikiMedia, type WikiMediaSummary } from '../services/mediaApi';
import { EventIllustration } from './EventIllustration';

interface HistoricalMediaProps {
  wikiTitle?: string;
  creditLabel?: string;
  fallbackMotif: IllustrationMotif;
  eraColor: string;
  eraLabel?: string;
  dateLabel?: string;
  aspectClass?: string;
  /** Render a bottom dark gradient scrim for overlaid text */
  scrim?: boolean;
  /** Show museum-style credit caption bar underneath */
  showCaptionBar?: boolean;
  /** Optional smooth scale on parent group hover */
  hoverZoom?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Displays verified real historical artwork / museum photography from Wikipedia's
 * REST API, smoothly crossfading over an atmospheric EventIllustration plate.
 * Guarantees ZERO broken <img> tags offline or on failed image loads.
 */
export const HistoricalMedia: React.FC<HistoricalMediaProps> = ({
  wikiTitle,
  creditLabel,
  fallbackMotif,
  eraColor,
  eraLabel,
  dateLabel,
  aspectClass = 'h-44',
  scrim = false,
  showCaptionBar = false,
  hoverZoom = false,
  className = '',
  children,
}) => {
  const [media, setMedia] = useState<WikiMediaSummary | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setImgLoaded(false);
    setImgFailed(false);
    setMedia(null);

    if (!wikiTitle) return;

    fetchWikiMedia(wikiTitle).then((res) => {
      if (!active) return;
      setMedia(res);
    });

    return () => {
      active = false;
    };
  }, [wikiTitle]);

  const showRealImage = Boolean(media?.thumbnailUrl && !imgFailed);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden bg-stone-950 ${aspectClass}`}>
        {/* Instant atmospheric plate backdrop + guaranteed offline fallback */}
        <div className="absolute inset-0">
          <EventIllustration
            motif={fallbackMotif}
            color={eraColor}
            eraLabel={eraLabel}
            dateLabel={dateLabel}
            compact
          />
        </div>

        {/* Real historical artwork / archaeological photography */}
        {showRealImage && media && (
          <img
            src={media.thumbnailUrl}
            alt={creditLabel ?? media.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
              imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            } ${hoverZoom ? 'group-hover:scale-105' : ''}`}
          />
        )}

        {/* Editorial dark gradient scrim for crisp overlaid typography */}
        {scrim && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-stone-950/20" />
        )}

        {/* Subtle era-color top gleam */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1"
          style={{ backgroundColor: eraColor }}
        />

        {children}
      </div>

      {showCaptionBar && (
        <div className="flex items-center justify-between gap-2 border-t border-stone-200/80 bg-parchment-100/90 px-3.5 py-2 text-[11px] dark:border-stone-800 dark:bg-stone-925">
          <span className="truncate font-serif italic text-stone-700 dark:text-stone-300">
            {creditLabel ?? media?.title ?? 'Archival Historical Plate'}
          </span>
          {showRealImage && imgLoaded && media?.pageUrl ? (
            <a
              href={media.pageUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-amber-800 hover:underline dark:text-amber-400"
              onClick={(e) => e.stopPropagation()}
            >
              Wikimedia <ExternalLink className="h-2.5 w-2.5" />
            </a>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-stone-400">
              <Sparkles className="h-2.5 w-2.5" /> Exhibit Plate
            </span>
          )}
        </div>
      )}
    </div>
  );
};
