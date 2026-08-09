import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import HomePage from './pages/HomePage';
import TicTacToePage from './pages/TicTacToePage';
import MindGamePage from './pages/MindGamePage';
import MemoryGamePage from './pages/MemoryGamePage';

export default function App() {
  const location = useLocation();

  return (
    <>
      <AnimatedBackground />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tic-tac-toe" element={<TicTacToePage />} />
          <Route path="/mind-game" element={<MindGamePage />} />
          <Route path="/memory-game" element={<MemoryGamePage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
