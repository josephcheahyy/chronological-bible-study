import React, { Suspense, useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Clock,
  Users,
  Map as MapIcon,
  BookOpen,
  BookOpenCheck,
  BookmarkCheck,
  Sun,
  Moon,
  HelpCircle,
  ScrollText,
  Trophy,
  Search,
  Menu,
  X,
  Globe,
  ArrowLeftRight,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { EventDrawer } from './EventDrawer';
import { OrderExplainerModal } from './OrderExplainerModal';
import { GlobalSearchModal } from './GlobalSearchModal';
import { BackupTransferModal } from './BackupTransferModal';

const DESKTOP_NAV_ITEMS = [
  { to: '/', label: 'Roadmap', icon: Compass, end: true },
  { to: '/study', label: 'Study', icon: BookOpenCheck, end: false },
  { to: '/timeline', label: 'Timeline', icon: Clock, end: false },
  { to: '/characters', label: 'Characters', icon: Users, end: false },
  { to: '/map', label: 'Atlas', icon: MapIcon, end: false },
  { to: '/books', label: 'Books', icon: BookOpen, end: false },
  { to: '/challenge', label: 'Challenge', icon: Trophy, end: false },
];

const MOBILE_PRIMARY_TABS = [
  { to: '/', label: 'Roadmap', icon: Compass, end: true },
  { to: '/study', label: 'Study', icon: BookOpenCheck, end: false },
  { to: '/timeline', label: 'Timeline', icon: Clock, end: false },
  { to: '/map', label: 'Atlas', icon: MapIcon, end: false },
];

export const Layout: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    toggleTheme,
    openOrderModal,
    openBackupModal,
    overallProgress,
    setCompanionLanguage,
    wordBankCount,
    announcement,
  } = useStudy();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreSheetRef = useRef<HTMLDivElement>(null);

  useDialogA11y(isMoreOpen, moreSheetRef, () => setIsMoreOpen(false));

  // Global Ctrl+K / Cmd+K shortcut for Quick Verse & Context Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isChineseOn = state.companionLanguage === 'zh';

  const toggleCompanionLang = () => {
    setCompanionLanguage(isChineseOn ? 'off' : 'zh');
  };

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-parchment-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-xl focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-amber-300 focus:shadow-lg dark:focus:bg-amber-500 dark:focus:text-stone-950"
      >
        Skip to main content
      </a>

      {/* Global Screen-Reader Live Status Region */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* Editorial Top Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-parchment-50/95 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-950/95">
        <div className="mx-auto flex h-15 sm:h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
          {/* Brand */}
          <NavLink to="/" className="group flex shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-900 text-amber-400 shadow-sm transition group-hover:scale-105 dark:bg-amber-600 dark:text-stone-950">
              <ScrollText className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="whitespace-nowrap font-serif text-lg font-bold tracking-tight text-stone-900 dark:text-parchment-50">
                Chronos Scripture
              </div>
              <div className="hidden 2xl:block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                Chronological Bible Atlas
              </div>
            </div>
          </NavLink>

          {/* Desktop Navigation (>= lg / 1024px) */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {DESKTOP_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-[12px] xl:text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                      : 'text-stone-600 hover:bg-parchment-200/70 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Utility controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* Global Ctrl+K Search */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex min-h-[38px] min-w-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white/90 px-2 sm:px-2.5 py-1.5 text-xs font-medium text-stone-600 shadow-sm hover:border-amber-600 hover:text-stone-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-500"
              title="Search any Bible verse or keyword (Ctrl+K)"
              aria-label="Search verse or keyword"
            >
              <Search className="h-4 w-4 text-amber-700 dark:text-amber-400" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden 2xl:inline rounded bg-parchment-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                Ctrl K
              </kbd>
            </button>

            {/* Desktop Word Bank Pill */}
            <NavLink
              to="/wordbank"
              className={({ isActive }) =>
                `hidden lg:inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-amber-600 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-stone-200 bg-white/85 text-stone-700 hover:border-amber-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200'
                }`
              }
              title="My Word Bank & Flashcards"
            >
              <BookmarkCheck className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <span className="hidden xl:inline">Words</span>
              <span className="rounded bg-amber-600/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                {wordBankCount}
              </span>
            </NavLink>

            {/* 1-Tap Bilingual Companion Toggle (EN <-> 中文) */}
            <button
              type="button"
              onClick={toggleCompanionLang}
              aria-pressed={isChineseOn}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1.5 font-mono text-[11px] font-bold transition ${
                isChineseOn
                  ? 'border-amber-600 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-stone-200 bg-white/85 text-stone-700 hover:border-amber-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300'
              }`}
              title={
                isChineseOn
                  ? 'Bilingual mode ON (English + 简体中文) — click for English only'
                  : 'English only — click to enable 简体中文 companion'
              }
            >
              <Globe className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <span>{isChineseOn ? '中文' : 'EN'}</span>
            </button>

            {/* Phone <-> PC Backup & Transfer (Desktop) */}
            <button
              type="button"
              onClick={openBackupModal}
              className="hidden lg:inline-flex min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white/80 p-1.5 text-stone-700 hover:border-amber-600 hover:text-amber-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-500"
              title="Backup & Transfer Progress (Phone ↔ PC)"
              aria-label="Backup and transfer progress"
            >
              <ArrowLeftRight className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            </button>

            <button
              type="button"
              onClick={openOrderModal}
              className="hidden xl:inline-flex min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white/80 p-1.5 text-stone-700 hover:border-amber-600 hover:text-amber-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-500"
              title="Why isn't the Bible in chronological order?"
              aria-label="Why isn't the Bible in chronological order?"
            >
              <HelpCircle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            </button>

            <div
              className="hidden xl:flex min-h-[38px] items-center gap-1 rounded-lg border border-stone-200 bg-parchment-100/80 px-2 py-1.5 font-mono text-[11px] dark:border-stone-800 dark:bg-stone-900"
              title="Overall study progress"
            >
              <span className="font-semibold text-amber-800 dark:text-amber-400">
                {overallProgress.percent}%
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={state.theme === 'dark'}
              aria-label="Toggle color theme"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-stone-200 bg-white/80 p-1.5 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 pb-[calc(4.75rem+env(safe-area-inset-bottom))] outline-none lg:pb-8"
      >
        <Suspense
          fallback={
            <div
              role="status"
              aria-label="Loading view"
              className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-5 animate-pulse"
            >
              <div className="h-4 w-36 rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-9 w-72 max-w-full rounded-lg bg-stone-200 dark:bg-stone-800" />
              <div className="grid gap-4 md:grid-cols-3">
                <div className="h-36 rounded-2xl border border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/60" />
                <div className="h-36 rounded-2xl border border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/60" />
                <div className="h-36 rounded-2xl border border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/60" />
              </div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      {/* Mobile / Tablet 5-Tab Bottom Bar (< lg) with safe-area padding */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-stone-200 bg-parchment-50/95 px-1 pt-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden dark:border-stone-800 dark:bg-stone-950/95"
        aria-label="Mobile navigation"
      >
        {MOBILE_PRIMARY_TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setIsMoreOpen(false)}
            className={({ isActive }) =>
              `flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-medium transition ${
                isActive
                  ? 'font-bold text-amber-800 dark:text-amber-400'
                  : 'text-stone-500 dark:text-stone-400'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}

        {/* 5th Tab: More Sheet Trigger */}
        <button
          type="button"
          onClick={() => setIsMoreOpen((v) => !v)}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-medium transition ${
            isMoreOpen
              ? 'font-bold text-amber-800 dark:text-amber-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
          aria-expanded={isMoreOpen}
          aria-label="More study tools"
        >
          <Menu className="h-5 w-5" />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile "More" Slide-Up Bottom Sheet */}
      <AnimatePresence>
        {isMoreOpen && (
          <motion.div
            key="more-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMoreOpen(false)}
            className="fixed inset-0 z-50 flex items-end bg-stone-950/60 backdrop-blur-[2px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="More study tools"
          >
            <motion.div
              ref={moreSheetRef}
              tabIndex={-1}
              key="more-sheet-panel"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl border-t border-stone-200 bg-parchment-50 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl space-y-4 dark:border-stone-800 dark:bg-stone-925"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                    Study Tools & Settings
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Overall progress: {overallProgress.percent}% ({overallProgress.completed}/
                    {overallProgress.total} events)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMoreOpen(false)}
                  aria-label="Close more menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-200/70 text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation tiles */}
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { to: '/characters', label: 'Characters', sub: 'Lifespans & Tree', icon: Users },
                  { to: '/books', label: '66 Books', sub: 'Morphing Shelf', icon: BookOpen },
                  { to: '/challenge', label: 'Challenge', sub: 'Chrono Quizzes', icon: Trophy },
                  {
                    to: '/wordbank',
                    label: 'My Word Bank',
                    sub: `${wordBankCount} saved · Flashcards`,
                    icon: BookmarkCheck,
                  },
                ].map(({ to, label, sub, icon: Icon }) => (
                  <button
                    key={to}
                    type="button"
                    onClick={() => {
                      setIsMoreOpen(false);
                      navigate(to);
                    }}
                    className="flex min-h-[68px] items-center gap-3 rounded-2xl border border-stone-200 bg-white/90 p-3 text-left transition active:scale-[0.98] dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        {label}
                      </div>
                      <div className="truncate text-[11px] text-stone-500 dark:text-stone-400">
                        {sub}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Companion Language Switcher (English Only | EN + 简体中文) */}
              <div className="rounded-2xl border border-stone-200 bg-white/85 p-3.5 dark:border-stone-800 dark:bg-stone-900">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <Globe className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                  Bilingual Companion Mode
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    aria-pressed={!isChineseOn}
                    onClick={() => setCompanionLanguage('off')}
                    className={`min-h-[40px] rounded-xl text-xs font-bold transition ${
                      !isChineseOn
                        ? 'bg-stone-900 text-amber-300 dark:bg-amber-500 dark:text-stone-950'
                        : 'bg-parchment-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    English Only
                  </button>
                  <button
                    type="button"
                    aria-pressed={isChineseOn}
                    onClick={() => setCompanionLanguage('zh')}
                    className={`min-h-[40px] rounded-xl text-xs font-bold transition ${
                      isChineseOn
                        ? 'bg-stone-900 text-amber-300 dark:bg-amber-500 dark:text-stone-950'
                        : 'bg-parchment-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    EN + 简体中文
                  </button>
                </div>
              </div>

              {/* Action buttons: Backup & Transfer + Why Out of Order */}
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    openBackupModal();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                >
                  <ArrowLeftRight className="h-4 w-4 text-amber-700 dark:text-amber-400" /> Backup
                  & Transfer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    openOrderModal();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400/70 bg-amber-50/80 px-4 py-2.5 text-xs font-bold text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
                >
                  <HelpCircle className="h-4 w-4" /> Why Out of Order?
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Slide-Over Drawer, Modals & Ctrl+K Search */}
      <EventDrawer />
      <OrderExplainerModal />
      <BackupTransferModal />
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};
