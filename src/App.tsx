import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StudyProvider } from './context/StudyContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { StudyPage } from './pages/StudyPage';
import { TimelinePage } from './pages/TimelinePage';
import { CharactersPage } from './pages/CharactersPage';
import { AtlasPage } from './pages/AtlasPage';
import { BooksPage } from './pages/BooksPage';
import { ChallengePage } from './pages/ChallengePage';
import { WordBankPage } from './pages/WordBankPage';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <StudyProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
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
        </BrowserRouter>
      </StudyProvider>
    </MotionConfig>
  );
};

export default App;
