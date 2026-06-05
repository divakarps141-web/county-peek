import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Favourites from './pages/Favourites';
import NotFound from './pages/NotFound';
import LoadingSpinner from './components/LoadingSpinner';
import './styles/index.css';
import './styles/App.css';

const CountryPage = lazy(() => import('./pages/CountryPage'));

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/country/:code"
          element={
            <Suspense fallback={<LoadingSpinner message="Loading country…" />}>
              <CountryPage />
            </Suspense>
          }
        />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
