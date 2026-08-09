import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function GameOver({ winner, hasDraw, onRestart }) {
  return (
    <motion.div
      className="ttt-game-over"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <motion.div
        className="ttt-game-over-icon"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.15 }}
      >
        {winner ? '🏆' : '🤝'}
      </motion.div>

      <motion.h2
        className={winner ? 'win-text' : 'draw-text'}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {winner ? 'Victory!' : "It's a Draw!"}
      </motion.h2>

      {winner && (
        <motion.p
          className="winner-name"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {winner} wins the game!
        </motion.p>
      )}

      {hasDraw && (
        <motion.p
          className="winner-name"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Well played, both sides!
        </motion.p>
      )}

      <motion.div
        className="ttt-game-over-actions"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          className="glow-btn"
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Play Again
        </motion.button>
        <Link to="/" className="btn-secondary" style={{ textDecoration: 'none' }}>
          Back to Hub
        </Link>
      </motion.div>
    </motion.div>
  );
}
