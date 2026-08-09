import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './GameCard.css';

export default function GameCard({ title, description, icon, to, accentColor, delay = 0 }) {
  return (
    <motion.div
      className="game-card"
      style={{ '--accent': accentColor }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <Link to={to} className="game-card-link">
        <div className="game-card-icon">{icon}</div>
        <h3 className="game-card-title">{title}</h3>
        <p className="game-card-desc">{description}</p>
        <motion.button
          className="game-card-cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Play Now</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </Link>
    </motion.div>
  );
}
