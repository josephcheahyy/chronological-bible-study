import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import { CHARACTER_MAP, ERA_MAP, type Character } from '../data';

interface FamilyTreeGraphProps {
  activeChar: Character;
  onSelectCharacter: (id: string) => void;
}

/**
 * Interactive SVG node-and-connector visual lineage graph:
 * Parents row (top) -> Active Character centerpiece (middle) -> Children row (bottom).
 * Clicking any node smoothly recenters the character dossier and tree.
 */
export const FamilyTreeGraph: React.FC<FamilyTreeGraphProps> = ({
  activeChar,
  onSelectCharacter,
}) => {
  const parents = activeChar.parents
    .map((id) => CHARACTER_MAP.get(id))
    .filter((c): c is Character => Boolean(c));
  const children = activeChar.children
    .map((id) => CHARACTER_MAP.get(id))
    .filter((c): c is Character => Boolean(c));

  if (parents.length === 0 && children.length === 0) return null;

  const width = 560;
  const height = parents.length > 0 && children.length > 0 ? 250 : 185;
  const centerY = parents.length > 0 && children.length > 0 ? 125 : parents.length > 0 ? 132 : 54;
  const parentY = 42;
  const childY = parents.length > 0 ? 208 : 142;

  const distributeX = (count: number) => {
    if (count === 1) return [width / 2];
    const margin = 110;
    const step = (width - margin * 2) / (count - 1);
    return Array.from({ length: count }, (_, i) => margin + i * step);
  };

  const parentXs = distributeX(parents.length);
  const childXs = distributeX(children.length);
  const activeEra = ERA_MAP.get(activeChar.eraIds[0]);

  return (
    <div className="rounded-xl border border-stone-200 bg-parchment-50/90 p-4 dark:border-stone-800 dark:bg-stone-950/60">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          <GitBranch className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          Interactive Visual Family Tree
        </div>
        <span className="text-[11px] text-stone-400">
          <span className="sm:hidden">Swipe & tap node</span>
          <span className="hidden sm:inline">Click any node to recenter</span>
        </span>
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto min-w-[440px] w-full max-w-[560px]"
          role="img"
          aria-label={`Family lineage tree for ${activeChar.name}`}
        >
          {/* Animated curved connectors: Parents -> Active */}
          {parents.map((p, idx) => {
            const x = parentXs[idx];
            const d = `M ${x} ${parentY + 20} C ${x} ${(parentY + centerY) / 2}, ${width / 2} ${(parentY + centerY) / 2}, ${width / 2} ${centerY - 24}`;
            return (
              <motion.path
                key={`edge-p-${p.id}`}
                d={d}
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
                strokeOpacity="0.65"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {/* Animated curved connectors: Active -> Children */}
          {children.map((c, idx) => {
            const x = childXs[idx];
            const d = `M ${width / 2} ${centerY + 24} C ${width / 2} ${(centerY + childY) / 2}, ${x} ${(centerY + childY) / 2}, ${x} ${childY - 20}`;
            return (
              <motion.path
                key={`edge-c-${c.id}`}
                d={d}
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
                strokeOpacity="0.65"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {/* Parent Nodes */}
          {parents.map((p, idx) => {
            const x = parentXs[idx];
            const era = ERA_MAP.get(p.eraIds[0]);
            return (
              <g
                key={p.id}
                onClick={() => onSelectCharacter(p.id)}
                className="cursor-pointer group"
              >
                <rect
                  x={x - 74}
                  y={parentY - 20}
                  width="148"
                  height="40"
                  rx="12"
                  className="fill-white stroke-stone-300 transition group-hover:stroke-amber-600 dark:fill-stone-900 dark:stroke-stone-700"
                  strokeWidth="1.5"
                />
                <circle cx={x - 54} cy={parentY} r="10" fill={era?.color ?? '#8B6F47'} />
                <text
                  x={x - 54}
                  y={parentY + 3}
                  textAnchor="middle"
                  className="fill-white font-mono text-[8px] font-bold"
                >
                  #{p.firstAppearanceOrder}
                </text>
                <text
                  x={x + 10}
                  y={parentY - 2}
                  textAnchor="middle"
                  className="fill-stone-900 font-serif text-[14px] font-bold dark:fill-stone-100"
                >
                  {p.name}
                </text>
                <text
                  x={x + 10}
                  y={parentY + 11}
                  textAnchor="middle"
                  className="fill-stone-500 font-mono text-[8px] uppercase"
                >
                  Parent
                </text>
              </g>
            );
          })}

          {/* Active Character Centerpiece Node */}
          <g>
            <rect
              x={width / 2 - 96}
              y={centerY - 24}
              width="192"
              height="48"
              rx="14"
              fill={activeEra?.color ?? '#B47B38'}
              stroke="#fde68a"
              strokeWidth="2.5"
            />
            <text
              x={width / 2}
              y={centerY - 3}
              textAnchor="middle"
              className="fill-white font-serif text-[16px] font-bold"
            >
              {activeChar.name}
            </text>
            <text
              x={width / 2}
              y={centerY + 12}
              textAnchor="middle"
              className="fill-amber-100 font-mono text-[9px] uppercase tracking-wider"
            >
              #{activeChar.firstAppearanceOrder} · Selected Focus
            </text>
          </g>

          {/* Children Nodes */}
          {children.map((c, idx) => {
            const x = childXs[idx];
            const era = ERA_MAP.get(c.eraIds[0]);
            return (
              <g
                key={c.id}
                onClick={() => onSelectCharacter(c.id)}
                className="cursor-pointer group"
              >
                <rect
                  x={x - 74}
                  y={childY - 20}
                  width="148"
                  height="40"
                  rx="12"
                  className="fill-white stroke-stone-300 transition group-hover:stroke-amber-600 dark:fill-stone-900 dark:stroke-stone-700"
                  strokeWidth="1.5"
                />
                <circle cx={x - 54} cy={childY} r="10" fill={era?.color ?? '#8B6F47'} />
                <text
                  x={x - 54}
                  y={childY + 3}
                  textAnchor="middle"
                  className="fill-white font-mono text-[8px] font-bold"
                >
                  #{c.firstAppearanceOrder}
                </text>
                <text
                  x={x + 10}
                  y={childY - 2}
                  textAnchor="middle"
                  className="fill-stone-900 font-serif text-[14px] font-bold dark:fill-stone-100"
                >
                  {c.name}
                </text>
                <text
                  x={x + 10}
                  y={childY + 11}
                  textAnchor="middle"
                  className="fill-stone-500 font-mono text-[8px] uppercase"
                >
                  Child / Heir
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
