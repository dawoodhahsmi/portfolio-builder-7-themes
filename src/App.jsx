import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import PortfolioPreviewPage from './pages/PortfolioPreviewExperience';

export default function App() {
  const location = useLocation();
  return (
    <PortfolioProvider>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/preview" element={<PortfolioPreviewPage />} />
        </Routes>
      </AnimatePresence>
    </PortfolioProvider>
  );
}
