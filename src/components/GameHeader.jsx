import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './GameHeader.css';

export default function GameHeader({ gameName }) {
  return (
    <motion.header
      className="game-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="game-header-inner">
        <Link to="/" className="game-header-brand">
          <span className="game-header-logo">🎮</span>
          <span className="game-header-title">Game Hub</span>
        </Link>

        {gameName && (
          <span className="game-header-current">
            <span className="game-header-divider">/</span>
            {gameName}
          </span>
        )}

        <Link to="/" className="game-header-back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back to Hub</span>
        </Link>
      </div>
    </motion.header>
  );
}
