import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import GameHeader from '../components/GameHeader';
import PageTransition from '../components/PageTransition';
import './MindGamePage.css';

export default function MindGamePage() {
  const [currentGuess, setCurrentGuess] = useState(50);
  const [range, setRange] = useState({ min: 1, max: 100 });
  const [guessCount, setGuessCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [guessHistory, setGuessHistory] = useState([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const prevGuessRef = useRef(50);

  const handleHigher = () => {
    setGuessHistory(prev => [...prev, { guess: currentGuess, feedback: 'Higher' }]);
    setRange((prev) => ({ ...prev, min: currentGuess + 1 }));
    setGuessCount((prev) => prev + 1);
  };

  const handleLower = () => {
    setGuessHistory(prev => [...prev, { guess: currentGuess, feedback: 'Lower' }]);
    setRange((prev) => ({ ...prev, max: currentGuess - 1 }));
    setGuessCount((prev) => prev + 1);
  };

  const handleCorrect = () => {
    setGuessHistory(prev => [...prev, { guess: currentGuess, feedback: 'Correct!' }]);
    setIsCorrect(true);
    setGameOver(true);
    setGuessCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (range.min > range.max) {
      setGameOver(true);
      return;
    }
    const newGuess = Math.floor((range.min + range.max) / 2);
    prevGuessRef.current = currentGuess;
    setCurrentGuess(newGuess);
  }, [range]);

  const resetGame = () => {
    setRange({ min: 1, max: 100 });
    setCurrentGuess(50);
    setGuessCount(0);
    setGameOver(false);
    setIsCorrect(false);
    setGuessHistory([]);
    prevGuessRef.current = 50;
  };

  const rangePercent = ((currentGuess - 1) / 99) * 100;
  const rangeWidth = ((range.max - range.min) / 99) * 100;
  const rangeStart = ((range.min - 1) / 99) * 100;

  return (
    <PageTransition>
      <GameHeader gameName="Mind Game" />
      <div className="mind-page">
        <motion.div
          className="mind-container glass-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <AnimatePresence mode="wait">
            {!gameOver ? (
              <motion.div
                key="playing"
                className="mind-playing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Instructions */}
                <motion.div
                  className="mind-instructions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="mind-instructions-icon">🧠</span>
                  <p>Think of a number between <strong>1</strong> and <strong>100</strong></p>
                  <p className="mind-instructions-sub">I'll try to read your mind!</p>
                </motion.div>

                {/* Guess Display */}
                <motion.div className="mind-guess-section">
                  <p className="mind-guess-label">Is your number...</p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentGuess}
                      className="mind-guess-number"
                      initial={{ scale: 0.5, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0, y: -20 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      {currentGuess}
                    </motion.div>
                  </AnimatePresence>
                  <p className="mind-guess-question">?</p>
                </motion.div>

                {/* Range Visualization */}
                <div className="mind-range">
                  <div className="mind-range-labels">
                    <span>{range.min}</span>
                    <span className="mind-range-label-center">Range</span>
                    <span>{range.max}</span>
                  </div>
                  <div className="mind-range-bar">
                    <motion.div
                      className="mind-range-fill"
                      initial={false}
                      animate={{ left: `${rangeStart}%`, width: `${rangeWidth}%` }}
                      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    />
                    <motion.div
                      className="mind-range-marker"
                      initial={false}
                      animate={{ left: `${rangePercent}%` }}
                      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mind-actions">
                  <motion.button
                    className="mind-btn mind-btn-lower"
                    onClick={handleLower}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mind-btn-icon">↓</span>
                    <span>Lower</span>
                  </motion.button>

                  <motion.button
                    className="mind-btn mind-btn-correct"
                    onClick={handleCorrect}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mind-btn-icon">✓</span>
                    <span>Correct!</span>
                  </motion.button>

                  <motion.button
                    className="mind-btn mind-btn-higher"
                    onClick={handleHigher}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mind-btn-icon">↑</span>
                    <span>Higher</span>
                  </motion.button>
                </div>

                {/* Guess Counter */}
                <motion.div
                  className="mind-stats"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="mind-stat">
                    <span className="mind-stat-value">{guessCount}</span>
                    <span className="mind-stat-label">Guesses</span>
                  </div>
                  <div className="mind-stat">
                    <span className="mind-stat-value">{range.max - range.min + 1}</span>
                    <span className="mind-stat-label">Remaining</span>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="gameover"
                className="mind-gameover"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <motion.div
                  className="mind-gameover-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.15 }}
                >
                  {isCorrect ? '🎯' : '🤔'}
                </motion.div>

                <motion.h2
                  className={`mind-gameover-title ${isCorrect ? 'gradient-text-accent' : ''}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {isCorrect ? 'Mind Read!' : 'Game Over!'}
                </motion.h2>

                <motion.p
                  className="mind-gameover-message"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {isCorrect 
                    ? `I guessed your number ${currentGuess} in ${guessCount} tries!`
                    : 'It seems like you tricked me! Want to try again?'
                  }
                </motion.p>

                <motion.div
                  className="mind-gameover-actions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.button
                    className="glow-btn"
                    onClick={resetGame}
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
            )}
          </AnimatePresence>
        </motion.div>

        {/* Guess History */}
        {guessHistory.length > 0 && (
          <motion.div
            className="mind-history glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="mind-history-title">Guess History</h3>
            <div className="mind-history-list">
              <AnimatePresence initial={false}>
                {[...guessHistory].reverse().map((entry, index) => (
                  <motion.div
                    key={guessHistory.length - 1 - index}
                    className={`mind-history-entry mind-history-${entry.feedback.toLowerCase().replace('!', '')}`}
                    initial={{ opacity: 0, x: -15, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="mind-history-num">{entry.guess}</span>
                    <span className={`mind-history-feedback`}>{entry.feedback}</span>
                    {index === 0 && <span className="mind-history-latest">latest</span>}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
