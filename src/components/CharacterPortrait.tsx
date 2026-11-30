import React, { useEffect, useState } from 'react';
import { CHARACTER_MEDIA } from '../data';
import { fetchWikiMedia } from '../services/mediaApi';

interface CharacterPortraitProps {
  characterId: string;
  name: string;
  order: number;
  eraColor: string;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\([^)]*\)/g, '')
    .replace(/^(King|Queen|Simon)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  characterId,
  name,
  order,
  eraColor,
  size = 'md',
}) => {
  const [thumbUrl, setThumbUrl] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const meta = CHARACTER_MEDIA[characterId];

  useEffect(() => {
    let active = true;
    setThumbUrl(null);
    setLoaded(false);
    setFailed(false);
    if (!meta?.wikiTitle) return;
    fetchWikiMedia(meta.wikiTitle).then((res) => {
      if (active && res?.thumbnailUrl) {
        setThumbUrl(res.thumbnailUrl);
      }
    });
    return () => {
      active = false;
    };
  }, [meta?.wikiTitle]);

  const dims =
    size === 'lg'
      ? 'h-16 w-16 text-xl'
      : size === 'sm'
      ? 'h-9 w-9 text-xs'
      : 'h-12 w-12 text-sm';

  return (
    <div className="relative shrink-0">
      <div
        className={`relative overflow-hidden rounded-full border-2 border-amber-500/70 shadow-sm flex items-center justify-center font-serif font-bold text-amber-50 ${dims}`}
        style={{
          background: `radial-gradient(circle at 30% 25%, ${eraColor}, #1c1917 90%)`,
        }}
      >
        <span className="tracking-wider select-none">{getInitials(name)}</span>
        {thumbUrl && !failed && (
          <img
            src={thumbUrl}
            alt={name}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
      <span
        className="absolute -bottom-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-white px-1 font-mono text-[9px] font-bold text-white shadow dark:border-stone-900"
        style={{ backgroundColor: eraColor }}
      >
        #{order}
      </span>
    </div>
  );
};
