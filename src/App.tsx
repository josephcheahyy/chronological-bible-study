import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { TimelinePage } from './pages/TimelinePage';
import { CharactersPage } from './pages/CharactersPage';
import { AtlasPage } from './pages/AtlasPage';
import { BooksPage } from './pages/BooksPage';

export const App: React.FC = () => {
  return (
    <StudyProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/map" element={<AtlasPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StudyProvider>
  );
};

export default App;
