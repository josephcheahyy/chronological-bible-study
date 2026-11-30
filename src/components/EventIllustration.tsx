import React, { useId } from 'react';
import type { IllustrationMotif } from '../data';

interface EventIllustrationProps {
  motif: IllustrationMotif;
  color: string;
  caption?: string;
  eraLabel?: string;
  dateLabel?: string;
  /** Compact mode fills parent container cleanly for blur-up / card backdrops */
  compact?: boolean;
  className?: string;
}

/**
 * Rich, atmospheric layered editorial museum plates with radial ambient lighting,
 * depth gradients, and gold-foil archival framing. Serves both as an instant blur-up
 * placeholder and guaranteed offline fallback.
 */
export const EventIllustration: React.FC<EventIllustrationProps> = ({
  motif,
  color,
  caption,
  eraLabel,
  dateLabel,
  compact = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const glowId = `glow-${uid}`;
  const bgId = `bg-${uid}`;
  const goldId = `gold-${uid}`;

  const renderArtwork = () => {
    switch (motif) {
      case 'creation':
        return (
          <g fill="none">
            <circle cx="240" cy="84" r="64" stroke={`url(#${goldId})`} strokeWidth="1" opacity="0.35" />
            <circle cx="240" cy="84" r="44" stroke={`url(#${goldId})`} strokeDasharray="3 4" strokeWidth="1.2" opacity="0.65" />
            <circle cx="240" cy="84" r="22" fill={color} fillOpacity="0.45" stroke={`url(#${goldId})`} strokeWidth="1.8" />
            <circle cx="240" cy="84" r="10" fill="#fef3c7" fillOpacity="0.8" />
            <path d="M55 134 Q148 106 240 134 T425 134" stroke="#f5d08a" strokeWidth="1.4" opacity="0.5" />
            <path d="M85 148 Q162 126 240 148 T395 148" stroke="#f5d08a" strokeWidth="1" opacity="0.3" />
            {[
              [118, 44, 2.2],
              [166, 28, 1.5],
              [324, 34, 2.2],
              [366, 60, 1.6],
              [148, 94, 1.4],
              [340, 96, 1.8],
              [290, 26, 1.3],
            ].map(([cx, cy, r], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={r} fill="#fef3c7" opacity="0.82" />
            ))}
          </g>
        );
      case 'eden':
        return (
          <g fill="none">
            <ellipse cx="240" cy="144" rx="135" ry="14" fill={color} fillOpacity="0.25" />
            <line x1="240" y1="142" x2="240" y2="54" stroke={`url(#${goldId})`} strokeWidth="3" />
            <circle cx="240" cy="56" r="38" fill={color} fillOpacity="0.32" stroke={`url(#${goldId})`} strokeWidth="1.4" />
            <circle cx="222" cy="52" r="20" fill="#fef3c7" fillOpacity="0.12" />
            <circle cx="258" cy="52" r="20" fill="#fef3c7" fillOpacity="0.12" />
            <path d="M240 88 C218 74 214 60 226 45 M240 82 C262 70 266 56 254 43" stroke="#f5d08a" strokeWidth="1.5" opacity="0.85" />
            <path d="M180 144 Q212 158 176 168 M300 144 Q268 158 304 168" stroke="#fde68a" strokeWidth="1.2" opacity="0.45" />
          </g>
        );
      case 'flood':
        return (
          <g fill="none">
            <path d="M115 114 A125 90 0 0 1 365 114" stroke={`url(#${goldId})`} strokeWidth="2.4" strokeDasharray="6 3" opacity="0.85" />
            <path d="M138 114 A102 74 0 0 1 342 114" stroke={color} strokeWidth="2" opacity="0.55" />
            <polygon points="172,106 308,106 292,130 188,130" fill={color} fillOpacity="0.5" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <rect x="200" y="92" width="80" height="14" fill="#fef3c7" fillOpacity="0.18" stroke="#f5d08a" strokeWidth="1.2" />
            <path d="M75 138 Q115 126 155 138 T235 138 T315 138 T395 138" stroke="#fde68a" strokeWidth="1.6" opacity="0.6" />
            <path d="M90 152 Q130 140 170 152 T250 152 T330 152 T390 152" stroke="#fde68a" strokeWidth="1.1" opacity="0.35" />
          </g>
        );
      case 'babel':
      case 'ziggurat':
        return (
          <g fill="none">
            <rect x="128" y="122" width="224" height="24" fill={color} fillOpacity="0.35" stroke={`url(#${goldId})`} strokeWidth="1.3" />
            <rect x="156" y="96" width="168" height="26" fill={color} fillOpacity="0.45" stroke={`url(#${goldId})`} strokeWidth="1.3" />
            <rect x="184" y="70" width="112" height="26" fill={color} fillOpacity="0.55" stroke={`url(#${goldId})`} strokeWidth="1.3" />
            <rect x="210" y="46" width="60" height="24" fill={color} fillOpacity="0.65" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <line x1="240" y1="146" x2="240" y2="70" stroke="#fef3c7" strokeDasharray="2 3" strokeWidth="1.4" opacity="0.7" />
            <path d="M85 146 H395" stroke="#f5d08a" strokeWidth="1.2" opacity="0.5" />
          </g>
        );
      case 'tent-journey':
      case 'job-suffering':
        return (
          <g fill="none">
            <polygon points="150,136 240,60 330,136" fill={color} fillOpacity="0.4" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <polygon points="218,136 240,94 262,136" fill="#0d0c0a" fillOpacity="0.55" stroke="#f5d08a" strokeWidth="1.1" />
            <path d="M85 136 H395" stroke="#f5d08a" strokeWidth="1.2" opacity="0.5" />
            <circle cx="342" cy="46" r="15" fill="#fef3c7" fillOpacity="0.22" stroke={`url(#${goldId})`} strokeWidth="1.3" />
            {[
              [122, 48],
              [154, 32],
              [194, 42],
              [290, 36],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="2" fill="#fef3c7" opacity="0.75" />
            ))}
          </g>
        );
      case 'egypt-pyramid':
        return (
          <g fill="none">
            <polygon points="122,140 218,46 314,140" fill={color} fillOpacity="0.42" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <polygon points="236,140 304,74 372,140" fill={color} fillOpacity="0.26" stroke="#f5d08a" strokeWidth="1.1" opacity="0.8" />
            <line x1="218" y1="46" x2="250" y2="140" stroke="#fef3c7" strokeWidth="1.1" opacity="0.45" />
            <circle cx="136" cy="44" r="16" fill="#fef3c7" fillOpacity="0.28" stroke={`url(#${goldId})`} strokeWidth="1.4" />
            <path d="M80 140 H400" stroke="#f5d08a" strokeWidth="1.2" opacity="0.5" />
          </g>
        );
      case 'burning-bush':
      case 'prophets-fire':
        return (
          <g fill="none">
            <circle cx="240" cy="88" r="62" stroke={`url(#${goldId})`} strokeDasharray="3 5" strokeWidth="1.1" opacity="0.4" />
            <path
              d="M240 28 C266 62 284 86 270 116 C260 132 250 138 240 138 C230 138 220 132 210 116 C196 86 214 62 240 28 Z"
              fill={color}
              fillOpacity="0.52"
              stroke={`url(#${goldId})`}
              strokeWidth="1.6"
            />
            <path
              d="M240 58 C254 80 262 96 252 114 C247 124 244 128 240 128 C236 128 233 124 228 114 C218 96 226 80 240 58 Z"
              fill="#fef3c7"
              fillOpacity="0.55"
            />
            <path d="M148 142 L240 126 L332 142" stroke="#f5d08a" strokeWidth="1.3" opacity="0.5" />
          </g>
        );
      case 'exodus-sea':
        return (
          <g fill="none">
            <path d="M85 140 C138 140 172 56 204 56 L204 140 Z" fill={color} fillOpacity="0.4" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <path d="M395 140 C342 140 308 56 276 56 L276 140 Z" fill={color} fillOpacity="0.4" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <path d="M214 140 L230 62 M266 140 L250 62" stroke="#fef3c7" strokeDasharray="3 3" strokeWidth="1.3" opacity="0.65" />
            <path d="M85 140 H395" stroke="#f5d08a" strokeWidth="1.5" opacity="0.6" />
          </g>
        );
      case 'sinai-tablets':
        return (
          <g fill="none">
            <path d="M172 136 V60 A28 28 0 0 1 228 60 V136 Z" fill={color} fillOpacity="0.42" stroke={`url(#${goldId})`} strokeWidth="1.7" />
            <path d="M252 136 V60 A28 28 0 0 1 308 60 V136 Z" fill={color} fillOpacity="0.42" stroke={`url(#${goldId})`} strokeWidth="1.7" />
            {[72, 85, 98, 111, 123].map((y) => (
              <React.Fragment key={y}>
                <line x1="184" y1={y} x2="216" y2={y} stroke="#fef3c7" strokeWidth="1.3" opacity="0.7" />
                <line x1="264" y1={y} x2="296" y2={y} stroke="#fef3c7" strokeWidth="1.3" opacity="0.7" />
              </React.Fragment>
            ))}
          </g>
        );
      case 'tabernacle':
      case 'solomon-temple':
        return (
          <g fill="none">
            <rect x="118" y="48" width="244" height="90" stroke="#f5d08a" strokeDasharray="4 3" strokeWidth="1.2" opacity="0.55" />
            <rect x="164" y="66" width="152" height="54" fill={color} fillOpacity="0.38" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <rect x="164" y="66" width="56" height="54" fill={color} fillOpacity="0.58" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <circle cx="192" cy="93" r="11" fill="#fef3c7" fillOpacity="0.65" />
            <circle cx="336" cy="93" r="8" stroke="#fef3c7" strokeWidth="1.4" opacity="0.75" />
          </g>
        );
      case 'conquest-wall':
      case 'divided-kingdom':
        return (
          <g fill="none">
            <path d="M110 138 V70 H144 V86 H178 V70 H216 V138 Z" fill={color} fillOpacity="0.42" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <path d="M264 138 V70 H302 V86 H336 V70 H370 V138 Z" fill={color} fillOpacity="0.32" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <line x1="240" y1="36" x2="240" y2="148" stroke="#fef3c7" strokeDasharray="4 4" strokeWidth="1.4" opacity="0.75" />
          </g>
        );
      case 'crown-harp':
        return (
          <g fill="none">
            <polygon
              points="162,122 178,62 212,96 240,50 268,96 302,62 318,122"
              fill={color}
              fillOpacity="0.46"
              stroke={`url(#${goldId})`}
              strokeWidth="1.8"
            />
            <rect x="162" y="122" width="156" height="14" fill={color} fillOpacity="0.62" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <circle cx="240" cy="42" r="5" fill="#fef3c7" />
          </g>
        );
      case 'exile-babylon':
      case 'cyrus-cylinder':
        return (
          <g fill="none">
            <ellipse cx="158" cy="92" rx="18" ry="38" fill={color} fillOpacity="0.52" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <ellipse cx="322" cy="92" rx="18" ry="38" fill={color} fillOpacity="0.22" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <line x1="158" y1="54" x2="322" y2="54" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <line x1="158" y1="130" x2="322" y2="130" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            {[70, 81, 92, 103, 114].map((y) => (
              <line key={y} x1="186" y1={y} x2="298" y2={y} stroke="#fef3c7" strokeDasharray="9 4 3 4" strokeWidth="1.2" opacity="0.6" />
            ))}
          </g>
        );
      case 'silent-years':
        return (
          <g fill="none">
            <polygon points="146,64 240,32 334,64" fill={color} fillOpacity="0.4" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            {[172, 208, 260, 296].map((x) => (
              <rect key={x} x={x} y="64" width="14" height="74" fill={color} fillOpacity="0.34" stroke="#f5d08a" strokeWidth="1.1" />
            ))}
            <path d="M142 138 H338" stroke={`url(#${goldId})`} strokeWidth="2.4" />
          </g>
        );
      case 'nativity-star':
        return (
          <g fill="none">
            <circle cx="240" cy="70" r="50" stroke={`url(#${goldId})`} strokeDasharray="2 5" strokeWidth="1.2" opacity="0.55" />
            <path d="M240 22 L250 60 L288 70 L250 80 L240 118 L230 80 L192 70 L230 60 Z" fill="#fef3c7" fillOpacity="0.55" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <path d="M105 140 Q175 114 240 132 Q305 116 375 140" stroke="#f5d08a" strokeWidth="1.4" opacity="0.6" />
          </g>
        );
      case 'galilee-ministry':
      case 'mediterranean-ship':
        return (
          <g fill="none">
            <path d="M168 112 Q240 140 312 112 Z" fill={color} fillOpacity="0.55" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            <line x1="240" y1="112" x2="240" y2="38" stroke={`url(#${goldId})`} strokeWidth="2" />
            <path d="M240 44 Q292 74 282 104 L240 104 Z" fill="#fef3c7" fillOpacity="0.3" stroke="#f5d08a" strokeWidth="1.3" />
            <path d="M95 138 Q138 126 181 138 T267 138 T353 138" stroke="#fde68a" strokeWidth="1.4" opacity="0.6" />
          </g>
        );
      case 'cross-empty-tomb':
        return (
          <g fill="none">
            <circle cx="240" cy="86" r="56" fill={color} fillOpacity="0.22" stroke={`url(#${goldId})`} strokeWidth="1.3" opacity="0.7" />
            <line x1="240" y1="30" x2="240" y2="142" stroke={`url(#${goldId})`} strokeWidth="4" />
            <line x1="200" y1="66" x2="280" y2="66" stroke={`url(#${goldId})`} strokeWidth="4" />
            <path d="M135 142 Q240 120 345 142" stroke="#f5d08a" strokeWidth="1.3" opacity="0.55" />
          </g>
        );
      case 'pentecost-flame':
        return (
          <g fill="none">
            {[174, 207, 240, 273, 306].map((x, idx) => {
              const h = idx === 2 ? 56 : idx === 1 || idx === 3 ? 42 : 30;
              return (
                <path
                  key={x}
                  d={`M${x} ${124 - h} C${x + 14} ${124 - h / 2} ${x + 12} 124 ${x} 124 C${x - 12} 124 ${x - 14} ${124 - h / 2} ${x} ${124 - h} Z`}
                  fill={idx === 2 ? '#fef3c7' : color}
                  fillOpacity={idx === 2 ? 0.65 : 0.45}
                  stroke={`url(#${goldId})`}
                  strokeWidth="1.4"
                />
              );
            })}
            <path d="M126 138 H354" stroke="#f5d08a" strokeWidth="1.3" opacity="0.5" />
          </g>
        );
      case 'patmos-vision':
        return (
          <g fill="none">
            <circle cx="240" cy="88" r="54" stroke={`url(#${goldId})`} strokeWidth="1.4" opacity="0.6" />
            <circle cx="240" cy="88" r="36" stroke="#fef3c7" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
            <circle cx="240" cy="88" r="16" fill="#fef3c7" fillOpacity="0.45" stroke={`url(#${goldId})`} strokeWidth="1.6" />
            {[0, 51, 103, 154, 206, 257, 309].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 240 + Math.cos(rad) * 45;
              const cy = 88 + Math.sin(rad) * 45;
              return <circle key={deg} cx={cx} cy={cy} r="4" fill="#fef3c7" />;
            })}
          </g>
        );
      case 'judges-scroll':
      case 'epistle-scroll':
      default:
        return (
          <g fill="none">
            <rect x="160" y="50" width="160" height="84" rx="4" fill={color} fillOpacity="0.38" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <rect x="146" y="44" width="16" height="96" rx="7" fill={color} fillOpacity="0.62" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            <rect x="318" y="44" width="16" height="96" rx="7" fill={color} fillOpacity="0.62" stroke={`url(#${goldId})`} strokeWidth="1.5" />
            {[70, 85, 100, 115].map((y) => (
              <line key={y} x1="182" y1={y} x2="298" y2={y} stroke="#fef3c7" strokeWidth="1.3" opacity="0.65" />
            ))}
          </g>
        );
    }
  };

  const svgContent = (
    <svg
      viewBox="0 0 480 176"
      preserveAspectRatio="xMidYMid slice"
      className={compact ? `h-full w-full ${className}` : `h-44 w-full ${className}`}
      role="img"
      aria-label={caption ?? eraLabel ?? 'Historical plate illustration'}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1b1815" />
          <stop offset="50%" stopColor="#26201b" />
          <stop offset="100%" stopColor="#13110e" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor={color} stopOpacity="0.62" />
          <stop offset="60%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0d0c0a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>

      <rect width="480" height="176" fill={`url(#${bgId})`} />
      <rect width="480" height="176" fill={`url(#${glowId})`} />
      {/* Subtle museum-foil corner frame */}
      <path
        d="M16 30 V14 H32 M464 30 V14 H448 M16 146 V162 H32 M464 146 V162 H448"
        stroke={`url(#${goldId})`}
        strokeWidth="1.2"
        opacity="0.45"
        fill="none"
      />
      {renderArtwork()}
    </svg>
  );

  if (compact) {
    return svgContent;
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-stone-200/90 bg-stone-950 shadow-sm dark:border-stone-800">
      <div className="relative">
        {svgContent}
        {(eraLabel || dateLabel) && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-stone-950/80 to-transparent px-4 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/90">
            <span>{eraLabel}</span>
            <span>{dateLabel}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-stone-800 bg-stone-925 px-4 py-2 text-center font-serif text-xs italic text-stone-300">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
