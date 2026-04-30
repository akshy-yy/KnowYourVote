import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Journey from './pages/Journey';
import Simulation from './pages/Simulation';
import MapScreen from './pages/MapScreen';
import Scenarios from './pages/Scenarios';
import Results from './pages/Results';
import Profile from './pages/Profile';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/scenarios" element={<Scenarios />} />
        <Route path="/results" element={<Results />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="app-container">
          <AnimatedRoutes />
        </div>
        <BottomNav />
      </AppProvider>
    </BrowserRouter>
  );
}
