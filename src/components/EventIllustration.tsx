import React from 'react';
import type { IllustrationMotif } from '../data';

interface EventIllustrationProps {
  motif: IllustrationMotif;
  color: string;
  caption: string;
  eraLabel: string;
  dateLabel: string;
}

/**
 * Deterministic editorial museum-plate SVG illustrations.
 * Guarantees crisp rendering offline with zero broken external image links.
 */
export const EventIllustration: React.FC<EventIllustrationProps> = ({
  motif,
  color,
  caption,
  eraLabel,
  dateLabel,
}) => {
  const renderArtwork = () => {
    switch (motif) {
      case 'creation':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.2">
            <circle cx="240" cy="85" r="52" opacity="0.22" />
            <circle cx="240" cy="85" r="36" strokeDasharray="3 4" opacity="0.5" />
            <circle cx="240" cy="85" r="18" fill={color} fillOpacity="0.3" stroke={color} />
            <path d="M90 132 Q165 110 240 132 T390 132" opacity="0.45" />
            <path d="M120 144 Q180 128 240 144 T360 144" opacity="0.25" />
            {[
              [130, 48],
              [175, 32],
              [315, 38],
              [355, 62],
              [155, 92],
              [332, 98],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 2 : 1.3} fill="currentColor" opacity="0.65" />
            ))}
          </g>
        );
      case 'eden':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <line x1="240" y1="142" x2="240" y2="54" stroke={color} strokeWidth="2.2" />
            <circle cx="240" cy="58" r="34" fill={color} fillOpacity="0.16" stroke={color} />
            <path d="M240 88 C220 75 215 62 225 48 M240 82 C260 72 266 58 256 46" opacity="0.7" />
            <path d="M115 142 Q175 130 240 142 Q305 130 365 142" opacity="0.45" />
            <path d="M200 142 Q220 155 185 162 M280 142 Q260 155 295 162" opacity="0.35" />
          </g>
        );
      case 'flood':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M130 112 A110 85 0 0 1 350 112" stroke={color} strokeWidth="2" strokeDasharray="5 3" opacity="0.7" />
            <path d="M148 112 A92 70 0 0 1 332 112" opacity="0.3" />
            <polygon points="180,108 300,108 286,128 194,128" fill={color} fillOpacity="0.22" stroke={color} />
            <rect x="206" y="96" width="68" height="12" opacity="0.65" />
            <path d="M95 136 Q130 126 165 136 T235 136 T305 136 T375 136" opacity="0.55" />
            <path d="M110 148 Q145 138 180 148 T250 148 T320 148 T365 148" opacity="0.3" />
          </g>
        );
      case 'babel':
      case 'ziggurat':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <rect x="140" y="122" width="200" height="22" fill={color} fillOpacity="0.16" stroke={color} />
            <rect x="164" y="98" width="152" height="24" fill={color} fillOpacity="0.22" stroke={color} />
            <rect x="190" y="74" width="100" height="24" fill={color} fillOpacity="0.28" stroke={color} />
            <rect x="214" y="52" width="52" height="22" fill={color} fillOpacity="0.36" stroke={color} />
            <line x1="240" y1="144" x2="240" y2="74" strokeDasharray="2 3" opacity="0.55" />
            <path d="M110 144 H370" opacity="0.5" />
          </g>
        );
      case 'tent-journey':
      case 'job-suffering':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <polygon points="165,134 240,68 315,134" fill={color} fillOpacity="0.2" stroke={color} />
            <polygon points="222,134 240,98 258,134" fill="currentColor" fillOpacity="0.12" />
            <path d="M105 134 H375" opacity="0.45" />
            <circle cx="330" cy="48" r="14" stroke={color} opacity="0.65" />
            {[
              [135, 52],
              [162, 36],
              [195, 44],
              [286, 40],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="1.8" fill="currentColor" opacity="0.6" />
            ))}
          </g>
        );
      case 'egypt-pyramid':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <polygon points="135,138 220,52 305,138" fill={color} fillOpacity="0.2" stroke={color} />
            <polygon points="240,138 302,78 364,138" fill={color} fillOpacity="0.12" opacity="0.8" />
            <line x1="220" y1="52" x2="248" y2="138" opacity="0.35" />
            <path d="M95 138 H385" opacity="0.5" />
            <circle cx="145" cy="48" r="13" fill={color} fillOpacity="0.25" stroke={color} />
          </g>
        );
      case 'burning-bush':
      case 'prophets-fire':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path
              d="M240 36 C262 66 278 86 266 112 C258 128 248 134 240 134 C232 134 222 128 214 112 C202 86 218 66 240 36 Z"
              fill={color}
              fillOpacity="0.24"
              stroke={color}
            />
            <path
              d="M240 62 C251 82 258 96 250 112 C246 120 243 124 240 124 C237 124 234 120 230 112 C222 96 229 82 240 62 Z"
              fill={color}
              fillOpacity="0.35"
            />
            <path d="M160 138 L240 124 L320 138" opacity="0.45" />
            <circle cx="240" cy="88" r="54" strokeDasharray="3 5" opacity="0.3" />
          </g>
        );
      case 'exodus-sea':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M100 138 C145 138 175 62 205 62 L205 138" fill={color} fillOpacity="0.18" stroke={color} />
            <path d="M380 138 C335 138 305 62 275 62 L275 138" fill={color} fillOpacity="0.18" stroke={color} />
            <path d="M215 138 L230 68 M265 138 L250 68" strokeDasharray="3 3" opacity="0.55" />
            <path d="M100 138 H380" opacity="0.6" />
          </g>
        );
      case 'sinai-tablets':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M178 132 V62 A24 24 0 0 1 226 62 V132 Z" fill={color} fillOpacity="0.2" stroke={color} />
            <path d="M254 132 V62 A24 24 0 0 1 302 62 V132 Z" fill={color} fillOpacity="0.2" stroke={color} />
            {[74, 86, 98, 110, 120].map((y) => (
              <React.Fragment key={y}>
                <line x1="188" y1={y} x2="216" y2={y} opacity="0.55" />
                <line x1="264" y1={y} x2="292" y2={y} opacity="0.55" />
              </React.Fragment>
            ))}
          </g>
        );
      case 'tabernacle':
      case 'solomon-temple':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <rect x="130" y="52" width="220" height="82" strokeDasharray="4 3" opacity="0.45" />
            <rect x="172" y="68" width="136" height="50" fill={color} fillOpacity="0.18" stroke={color} />
            <rect x="172" y="68" width="50" height="50" fill={color} fillOpacity="0.28" stroke={color} />
            <circle cx="197" cy="93" r="9" fill={color} fillOpacity="0.4" />
            <circle cx="328" cy="93" r="7" opacity="0.6" />
            <line x1="308" y1="68" x2="308" y2="118" strokeWidth="2.4" stroke={color} />
          </g>
        );
      case 'conquest-wall':
      case 'divided-kingdom':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M120 136 V74 H150 V88 H180 V74 H215 V136" fill={color} fillOpacity="0.2" stroke={color} />
            <path d="M265 136 V74 H300 V88 H330 V74 H360 V136" fill={color} fillOpacity="0.16" stroke={color} />
            <line x1="240" y1="42" x2="240" y2="144" strokeDasharray="4 4" stroke={color} opacity="0.7" />
            <path d="M100 136 H380" opacity="0.5" />
          </g>
        );
      case 'crown-harp':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.4">
            <polygon
              points="170,122 184,68 214,96 240,56 266,96 296,68 310,122"
              fill={color}
              fillOpacity="0.24"
              stroke={color}
            />
            <rect x="170" y="122" width="140" height="12" fill={color} fillOpacity="0.35" stroke={color} />
            <circle cx="240" cy="48" r="4" fill={color} />
          </g>
        );
      case 'exile-babylon':
      case 'cyrus-cylinder':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <ellipse cx="165" cy="94" rx="16" ry="34" fill={color} fillOpacity="0.25" stroke={color} />
            <ellipse cx="315" cy="94" rx="16" ry="34" stroke={color} />
            <line x1="165" y1="60" x2="315" y2="60" stroke={color} />
            <line x1="165" y1="128" x2="315" y2="128" stroke={color} />
            {[74, 84, 94, 104, 114].map((y) => (
              <line key={y} x1="190" y1={y} x2="292" y2={y} strokeDasharray="8 4 3 4" opacity="0.5" />
            ))}
          </g>
        );
      case 'silent-years':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M150 136 H330 M162 64 H318" stroke={color} strokeWidth="2" />
            <polygon points="154,64 240,36 326,64" fill={color} fillOpacity="0.18" stroke={color} />
            {[178, 212, 268, 302].map((x) => (
              <rect key={x} x={x} y="64" width="12" height="72" fill={color} fillOpacity="0.14" />
            ))}
          </g>
        );
      case 'nativity-star':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M240 28 L248 64 L284 72 L248 80 L240 116 L232 80 L196 72 L232 64 Z" fill={color} fillOpacity="0.28" stroke={color} />
            <circle cx="240" cy="72" r="44" strokeDasharray="2 5" opacity="0.35" />
            <path d="M120 138 Q180 116 240 132 Q300 118 360 138" opacity="0.5" />
          </g>
        );
      case 'galilee-ministry':
      case 'mediterranean-ship':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <path d="M175 112 Q240 136 305 112 Z" fill={color} fillOpacity="0.28" stroke={color} />
            <line x1="240" y1="112" x2="240" y2="44" stroke={color} strokeWidth="1.8" />
            <path d="M240 48 Q284 76 278 104 L240 104 Z" fill={color} fillOpacity="0.18" stroke={color} />
            <path d="M110 134 Q150 124 190 134 T270 134 T350 134" opacity="0.5" />
          </g>
        );
      case 'cross-empty-tomb':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.4">
            <circle cx="240" cy="86" r="52" stroke={color} opacity="0.25" />
            <line x1="240" y1="36" x2="240" y2="138" stroke={color} strokeWidth="3.2" />
            <line x1="204" y1="68" x2="276" y2="68" stroke={color} strokeWidth="3.2" />
            <path d="M150 138 Q240 120 330 138" opacity="0.45" />
          </g>
        );
      case 'pentecost-flame':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            {[180, 210, 240, 270, 300].map((x, idx) => {
              const h = idx === 2 ? 48 : idx === 1 || idx === 3 ? 38 : 28;
              return (
                <path
                  key={x}
                  d={`M${x} ${118 - h} C${x + 12} ${118 - h / 2} ${x + 10} 118 ${x} 118 C${x - 10} 118 ${x - 12} ${118 - h / 2} ${x} ${118 - h} Z`}
                  fill={color}
                  fillOpacity={idx === 2 ? 0.35 : 0.2}
                  stroke={color}
                />
              );
            })}
            <path d="M140 134 H340" opacity="0.4" />
          </g>
        );
      case 'patmos-vision':
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <circle cx="240" cy="88" r="50" stroke={color} opacity="0.45" />
            <circle cx="240" cy="88" r="34" strokeDasharray="3 3" opacity="0.5" />
            <circle cx="240" cy="88" r="14" fill={color} fillOpacity="0.3" stroke={color} />
            {[0, 51, 103, 154, 206, 257, 309].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 240 + Math.cos(rad) * 42;
              const cy = 88 + Math.sin(rad) * 42;
              return <circle key={deg} cx={cx} cy={cy} r="3.5" fill={color} />;
            })}
          </g>
        );
      case 'judges-scroll':
      case 'epistle-scroll':
      default:
        return (
          <g stroke="currentColor" fill="none" strokeWidth="1.3">
            <rect x="165" y="54" width="150" height="78" rx="4" fill={color} fillOpacity="0.16" stroke={color} />
            <rect x="153" y="48" width="14" height="90" rx="6" fill={color} fillOpacity="0.3" stroke={color} />
            <rect x="313" y="48" width="14" height="90" rx="6" fill={color} fillOpacity="0.3" stroke={color} />
            {[72, 86, 100, 114].map((y) => (
              <line key={y} x1="184" y1={y} x2="296" y2={y} opacity="0.5" />
            ))}
          </g>
        );
    }
  };

  return (
    <figure className="overflow-hidden rounded-xl border border-stone-200/80 bg-parchment-100/80 dark:border-stone-800 dark:bg-stone-900/70">
      <div className="relative flex flex-col items-center justify-center px-4 pt-3 pb-2 text-stone-700 dark:text-stone-300">
        <div className="flex w-full items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          <span>{eraLabel}</span>
          <span>{dateLabel}</span>
        </div>
        <svg
          viewBox="0 0 480 172"
          className="h-36 w-full max-w-[440px]"
          role="img"
          aria-label={caption}
        >
          {/* Decorative archival corner rules */}
          <path d="M16 28 V14 H30 M464 28 V14 H450 M16 144 V158 H30 M464 144 V158 H450" stroke="currentColor" strokeWidth="1" opacity="0.25" fill="none" />
          {renderArtwork()}
        </svg>
      </div>
      <figcaption className="border-t border-stone-200/70 bg-parchment-200/40 px-4 py-2 text-center font-serif text-xs italic text-stone-600 dark:border-stone-800 dark:bg-stone-950/50 dark:text-stone-400">
        {caption}
      </figcaption>
    </figure>
  );
};
