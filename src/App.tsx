import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StudyProvider } from './context/StudyContext';
import { Layout } from './components/Layout';

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const StudyPage = lazy(() =>
  import('./pages/StudyPage').then((m) => ({ default: m.StudyPage })),
);
const TimelinePage = lazy(() =>
  import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })),
);
const CharactersPage = lazy(() =>
  import('./pages/CharactersPage').then((m) => ({ default: m.CharactersPage })),
);
const AtlasPage = lazy(() =>
  import('./pages/AtlasPage').then((m) => ({ default: m.AtlasPage })),
);
const BooksPage = lazy(() =>
  import('./pages/BooksPage').then((m) => ({ default: m.BooksPage })),
);
const ChallengePage = lazy(() =>
  import('./pages/ChallengePage').then((m) => ({ default: m.ChallengePage })),
);
const WordBankPage = lazy(() =>
  import('./pages/WordBankPage').then((m) => ({ default: m.WordBankPage })),
);

const PageLoader: React.FC = () => (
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
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <StudyProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/study" element={<StudyPage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="/characters" element={<CharactersPage />} />
                <Route path="/map" element={<AtlasPage />} />
                <Route path="/books" element={<BooksPage />} />
                <Route path="/challenge" element={<ChallengePage />} />
                <Route path="/wordbank" element={<WordBankPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </StudyProvider>
    </MotionConfig>
  );
};

export default App;
