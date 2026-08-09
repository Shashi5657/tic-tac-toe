import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Player({ initialName, symbol, isActive, onChangeName }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  return (
    <motion.div
      className={`player-card${isActive ? ' active' : ''}`}
      animate={isActive ? {
        borderColor: symbol === 'X' ? 'rgba(124, 58, 237, 0.6)' : 'rgba(6, 182, 212, 0.6)',
      } : {
        borderColor: 'rgba(255, 255, 255, 0)',
      }}
      transition={{ duration: 0.3 }}
    >
      <span className={`player-symbol-badge symbol-${symbol.toLowerCase()}`}>
        {symbol}
      </span>
      <div className="player-info">
        {!isEditing ? (
          <span className="player-name-display">{playerName}</span>
        ) : (
          <input
            className="player-name-input"
            type="text"
            required
            value={playerName}
            onChange={handleChange}
            autoFocus
          />
        )}
      </div>
      <motion.button
        className="player-edit-btn"
        onClick={handleEditClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
      >
        {isEditing ? 'Save' : 'Edit'}
      </motion.button>
    </motion.div>
  );
}
