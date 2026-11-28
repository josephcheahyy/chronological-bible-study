import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Users,
  GitBranch,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  CHARACTERS,
  CHARACTER_MAP,
  ERAS,
  ERA_MAP,
  EVENT_MAP,
  formatYear,
  getContemporaries,
  getEventsForCharacter,
  type Character,
  type RoleCategory,
} from '../data';
import { useStudy } from '../context/StudyContext';

const ROLE_CATEGORIES: RoleCategory[] = [
  'Patriarch / Matriarch',
  'Deliverer / Leader',
  'King / Ruler',
  'Prophet',
  'Priest / Scribe',
  'Apostle / Disciple',
  'Key Figure',
];

export const CharactersPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEvent } = useStudy();

  const initialId = searchParams.get('id') ?? CHARACTERS[0].id;
  const [selectedId, setSelectedId] = useState<string>(
    CHARACTER_MAP.has(initialId) ? initialId : CHARACTERS[0].id,
  );
  const [query, setQuery] = useState('');
  const [eraFilter, setEraFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState<'all' | RoleCategory>('all');
  const [sortBy, setSortBy] = useState<'chronological' | 'alphabetical'>('chronological');

  const selectCharacter = (id: string) => {
    setSelectedId(id);
    searchParams.set('id', id);
    setSearchParams(searchParams, { replace: true });
  };

  const filteredCharacters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((ch) => {
      if (eraFilter !== 'all' && !ch.eraIds.includes(eraFilter)) return false;
      if (roleFilter !== 'all' && ch.roleCategory !== roleFilter) return false;
      if (q) {
        const hay = `${ch.name} ${ch.alsoKnownAs.join(' ')} ${ch.role} ${ch.shortBio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) =>
      sortBy === 'chronological'
        ? a.firstAppearanceOrder - b.firstAppearanceOrder
        : a.name.localeCompare(b.name),
    );
  }, [query, eraFilter, roleFilter, sortBy]);

  const activeChar: Character =
    CHARACTER_MAP.get(selectedId) ?? filteredCharacters[0] ?? CHARACTERS[0];

  const primaryEra = ERA_MAP.get(activeChar.eraIds[0]);
  const firstEvent = EVENT_MAP.get(activeChar.firstAppearanceEventId);
  const contemporaries = useMemo(() => getContemporaries(activeChar), [activeChar]);
  const characterEvents = useMemo(
    () => getEventsForCharacter(activeChar.id),
    [activeChar.id],
  );
  const parents = activeChar.parents
    .map((id) => CHARACTER_MAP.get(id))
    .filter((c): c is Character => Boolean(c));
  const children = activeChar.children
    .map((id) => CHARACTER_MAP.get(id))
    .filter((c): c is Character => Boolean(c));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            Who Appeared First?
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Character First-Appearance Explorer
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Sorted chronologically from #1 Adam through the Apostles—with exact lineage links and
            a live <strong>“Who Lived at the Same Time?”</strong> overlap engine.
          </p>
        </div>
        <div className="font-mono text-xs text-stone-500 dark:text-stone-400">
          {filteredCharacters.length} of {CHARACTERS.length} figures
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-stone-200 bg-white/80 p-4 sm:grid-cols-2 lg:grid-cols-5 dark:border-stone-800 dark:bg-stone-900/60">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, alias (e.g., Israel, Abram, Cephas)..."
            className="w-full rounded-xl border border-stone-200 bg-parchment-50 py-2 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          />
        </div>

        <select
          value={eraFilter}
          onChange={(e) => setEraFilter(e.target.value)}
          aria-label="Filter by Era"
          className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
        >
          <option value="all">All 14 Eras</option>
          {ERAS.map((e) => (
            <option key={e.id} value={e.id}>
              Era {e.order}: {e.shortName}
            </option>
          ))}
        </select>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as 'all' | RoleCategory)}
          aria-label="Filter by Role"
          className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
        >
          <option value="all">All Roles</option>
          {ROLE_CATEGORIES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <div className="flex rounded-xl border border-stone-200 bg-parchment-50 p-1 dark:border-stone-700 dark:bg-stone-950">
          <button
            type="button"
            onClick={() => setSortBy('chronological')}
            className={`flex-1 rounded-lg py-1 text-xs font-semibold transition ${
              sortBy === 'chronological'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            #1 → #46
          </button>
          <button
            type="button"
            onClick={() => setSortBy('alphabetical')}
            className={`flex-1 rounded-lg py-1 text-xs font-semibold transition ${
              sortBy === 'alphabetical'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            A → Z
          </button>
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Scrollable Character List */}
        <div className="lg:col-span-5 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
          {filteredCharacters.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-500 dark:border-stone-700">
              No characters match your filter.
            </div>
          ) : (
            filteredCharacters.map((ch) => {
              const era = ERA_MAP.get(ch.eraIds[0]);
              const isSelected = ch.id === activeChar.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => selectCharacter(ch.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/80 shadow-sm dark:border-amber-500 dark:bg-amber-950/30'
                      : 'border-stone-200 bg-white/80 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-stone-700'
                  }`}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                  >
                    #{ch.firstAppearanceOrder}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-serif text-lg font-bold text-stone-900 dark:text-parchment-50">
                        {ch.name}
                      </span>
                      <span className="shrink-0 rounded bg-parchment-100 px-1.5 py-0.5 text-[10px] font-mono text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                        Era {era?.order}
                      </span>
                    </div>
                    <div className="truncate text-xs text-stone-600 dark:text-stone-400">
                      {ch.role}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono text-amber-800/90 dark:text-amber-400/90">
                      1st: {ch.firstAppearanceRef}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Detailed Character Dossier */}
        <section className="lg:col-span-7 sticky top-20 rounded-2xl border border-stone-200 bg-white/90 p-6 shadow-sm space-y-6 dark:border-stone-800 dark:bg-stone-900/80">
          {/* Top Dossier Banner */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5 dark:border-stone-800">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold text-white"
                  style={{ backgroundColor: primaryEra?.color ?? '#8B6F47' }}
                >
                  First Appearance #{activeChar.firstAppearanceOrder}
                </span>
                <span className="rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  {activeChar.roleCategory}
                </span>
                <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                  {formatYear(activeChar.activeStartYear)} – {formatYear(activeChar.activeEndYear)}
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
                {activeChar.name}
              </h2>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-400">
                {activeChar.role}
              </p>

              {activeChar.alsoKnownAs.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <span>Also known as:</span>
                  {activeChar.alsoKnownAs.map((aka) => (
                    <span
                      key={aka}
                      className="rounded-full bg-parchment-100 px-2 py-0.5 text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                    >
                      {aka}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {firstEvent && (
              <button
                type="button"
                onClick={() => openEvent(firstEvent.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500"
              >
                <BookOpen className="h-3.5 w-3.5" />
                First Seen: {activeChar.firstAppearanceRef}
              </button>
            )}
          </div>

          {/* Bio + Lifespan */}
          <div className="space-y-2">
            <p className="text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
              {activeChar.shortBio}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-parchment-100 px-3 py-1.5 text-xs text-stone-700 dark:bg-stone-950 dark:text-stone-300">
              <Clock className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <strong>Lifespan / Activity:</strong> {activeChar.lifespanNote}
            </div>
          </div>

          {/* Lineage Links */}
          {(parents.length > 0 || children.length > 0) && (
            <div className="rounded-xl border border-stone-200 bg-parchment-50/80 p-4 dark:border-stone-800 dark:bg-stone-950/50">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <GitBranch className="h-3.5 w-3.5" /> Family Lineage Connections
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {parents.length > 0 && (
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold text-stone-500">Parents</div>
                    <div className="flex flex-wrap gap-1.5">
                      {parents.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => selectCharacter(p.id)}
                          className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                        >
                          #{p.firstAppearanceOrder} {p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {children.length > 0 && (
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold text-stone-500">
                      Children / Notable Offspring
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {children.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => selectCharacter(c.id)}
                          className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                        >
                          #{c.firstAppearanceOrder} {c.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Who Lived at the Same Time? */}
          <div className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> Who Lived at the Same Time?
              </div>
              <span className="font-mono text-[11px] text-amber-800/80 dark:text-amber-400/80">
                {contemporaries.length} overlapping figure{contemporaries.length === 1 ? '' : 's'}
              </span>
            </div>
            {contemporaries.length === 0 ? (
              <p className="text-xs text-stone-600 dark:text-stone-400">
                No other seeded figures overlap this active window directly.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {contemporaries.map((other) => {
                  const overlapStart = Math.max(activeChar.activeStartYear, other.activeStartYear);
                  const overlapEnd = Math.min(activeChar.activeEndYear, other.activeEndYear);
                  return (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => selectCharacter(other.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/80 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 transition hover:border-amber-600 dark:border-amber-800/60 dark:bg-stone-900 dark:text-stone-200"
                      title={`Estimated overlap: ${formatYear(overlapStart)} – ${formatYear(overlapEnd)}`}
                    >
                      <Users className="h-3 w-3 text-amber-700 dark:text-amber-400" />
                      <span>{other.name}</span>
                      <span className="font-mono text-[10px] text-stone-400">
                        ({formatYear(overlapStart)}–{formatYear(overlapEnd)})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* All Chronological Events Featuring This Character */}
          <div>
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Chronological Events ({characterEvents.length})
            </div>
            <div className="space-y-2">
              {characterEvents.map((evt) => {
                const era = ERA_MAP.get(evt.eraId);
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => openEvent(evt.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-stone-200 bg-parchment-50/70 px-4 py-3 text-left transition hover:border-amber-600 dark:border-stone-800 dark:bg-stone-950/60 dark:hover:border-amber-500"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                        >
                          #{evt.chronologicalOrder}
                        </span>
                        <span className="font-mono text-[11px] text-stone-500">
                          {evt.dateLabel}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                        {evt.title}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
