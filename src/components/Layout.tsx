import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Compass,
  Clock,
  Users,
  Map as MapIcon,
  BookOpen,
  Sun,
  Moon,
  HelpCircle,
  ScrollText,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EventDrawer } from './EventDrawer';
import { OrderExplainerModal } from './OrderExplainerModal';

const NAV_ITEMS = [
  { to: '/', label: 'Roadmap', icon: Compass, end: true },
  { to: '/timeline', label: 'Timeline', icon: Clock, end: false },
  { to: '/characters', label: 'Characters', icon: Users, end: false },
  { to: '/map', label: 'Atlas', icon: MapIcon, end: false },
  { to: '/books', label: '66 Books', icon: BookOpen, end: false },
];

export const Layout: React.FC = () => {
  const { state, toggleTheme, openOrderModal, overallProgress } = useStudy();

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Editorial Top Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-parchment-50/90 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <NavLink to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-400 shadow-sm transition group-hover:scale-105 dark:bg-amber-600 dark:text-stone-950">
              <ScrollText className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-xl font-bold tracking-tight text-stone-900 dark:text-parchment-50">
                Chronos Scripture
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                0-to-Hero Chronological Atlas
              </div>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                      : 'text-stone-600 hover:bg-parchment-200/70 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Utility controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openOrderModal}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-stone-200 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-600 hover:text-amber-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-500"
              title="Why isn't the Bible in chronological order?"
            >
              <HelpCircle className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
              <span className="hidden xl:inline">Why Out of Order?</span>
            </button>

            <div
              className="hidden sm:flex items-center gap-2 rounded-lg border border-stone-200 bg-parchment-100/80 px-2.5 py-1.5 text-xs font-mono dark:border-stone-800 dark:bg-stone-900"
              title="Overall study progress"
            >
              <span className="font-semibold text-amber-800 dark:text-amber-400">
                {overallProgress.percent}%
              </span>
              <span className="text-stone-500 dark:text-stone-400">
                {overallProgress.completed}/{overallProgress.total}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="rounded-lg border border-stone-200 bg-white/80 p-2 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              {state.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-8">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-stone-200 bg-parchment-50/95 px-2 py-2 backdrop-blur-md md:hidden dark:border-stone-800 dark:bg-stone-950/95"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[10px] font-medium transition ${
                isActive
                  ? 'text-amber-800 dark:text-amber-400 font-semibold'
                  : 'text-stone-500 dark:text-stone-400'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Global Slide-Over Drawer & Explainer Modal */}
      <EventDrawer />
      <OrderExplainerModal />
    </div>
  );
};
