import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import GameHeader from '../components/GameHeader';
import PageTransition from '../components/PageTransition';
import './MemoryGamePage.css';

const themes = {
  emojis: [
    '😃', '😂', '😍', '🤩', '🥳', '😎', '😇', '🤖',
    '🤡', '👽', '🎃', '💀', '👻', '🦄', '🐵', '🐶',
    '🐱', '🐭', '🐹', '🐰',
  ],
  animals: [
    '🐶', '🐱', '🐻', '🐰', '🦊', '🐼', '🦁', '🐸',
    '🐯', '🐮', '🐷', '🐵', '🦉', '🦆', '🦇', '🦄',
    '🐢', '🐙', '🦎', '🦕',
  ],
  fruits: [
    '🍎', '🍌', '🍇', '🍉', '🍒', '🥭', '🍍', '🍓',
    '🥥', '🍋', '🍊', '🥝', '🍑', '🍈', '🥑', '🥦',
    '🍅', '🌽', '🍆', '🥕',
  ],
  sports: [
    '⚽', '🏀', '🏈', '🎾', '⚾', '🏐', '🏉', '🥎',
    '🥊', '🏓', '🏸', '🥋', '⛳', '🏹', '🏒', '🏂',
    '🛹', '🎿', '🛼', '🚴',
  ],
  numbers: [...Array(50).keys()].map((n) => n + 1),
};

const themeLabels = {
  emojis: { label: 'Emojis', icon: '😃' },
  animals: { label: 'Animals', icon: '🦁' },
  fruits: { label: 'Fruits', icon: '🍎' },
  sports: { label: 'Sports', icon: '⚽' },
  numbers: { label: 'Numbers', icon: '🔢' },
};

const calculateTimeLimit = (gridSize) => 30 + (gridSize - 2) * 8;

export default function MemoryGamePage() {
  const [gridSize, setGridSize] = useState(4);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [won, setWon] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const [minMoves, setMinMoves] = useState(10);
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [theme, setTheme] = useState('emojis');
  const [gameStarted, setGameStarted] = useState(false);
  const [matchAnimation, setMatchAnimation] = useState([]);

  const flipAudioRef = useRef(null);
  const winAudioRef = useRef(null);
  const loseAudioRef = useRef(null);

  // Initialize audio refs once
  useEffect(() => {
    flipAudioRef.current = new Audio('/flip.mp3');
    winAudioRef.current = new Audio('/win.mp3');
    loseAudioRef.current = new Audio('/lose.mp3');
    
    // Set volume
    flipAudioRef.current.volume = 0.3;
    winAudioRef.current.volume = 0.5;
    loseAudioRef.current.volume = 0.5;
  }, []);

  const playSound = useCallback((audioRef) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const initializeGame = () => {
    const totalCards = gridSize * gridSize;
    const pairCount = Math.floor(totalCards / 2);
    let themeIcons = [...themes[theme]];

    while (themeIcons.length < pairCount) {
      themeIcons = [...themeIcons, ...themes[theme]];
    }

    const selectedIcons = themeIcons.slice(0, pairCount);
    const shuffledCards = [...selectedIcons, ...selectedIcons]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards)
      .map((icon, index) => ({ id: index, value: icon }));

    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setWon(false);
    setMoves(0);
    setGameOver(false);
    setScore(0);
    setMatchAnimation([]);
    const timeLimit = calculateTimeLimit(gridSize);
    setTimeLeft(timeLimit);
    setTimerRunning(true);
    setGameStarted(true);
  };

  // Timer countdown
  useEffect(() => {
    if (timerRunning && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && timerRunning) {
      setGameOver(true);
      setTimerRunning(false);
      playSound(loseAudioRef);
    }
  }, [timeLeft, timerRunning, playSound]);

  // Max moves check
  useEffect(() => {
    if (moves > minMoves && gameStarted) {
      setGameOver(true);
      setTimerRunning(false);
      playSound(loseAudioRef);
    }
  }, [moves, minMoves, gameStarted, playSound]);

  // Win check
  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0 && moves <= minMoves) {
      setWon(true);
      setTimerRunning(false);
      playSound(winAudioRef);
      const calculatedScore = timeLeft * 10 + (minMoves - moves) * 20;
      setScore(calculatedScore > 0 ? calculatedScore : 0);
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#7c3aed', '#06b6d4', '#ec4899', '#10b981', '#f97316'],
        });
      }, 300);
    }
  }, [solved, cards, moves, minMoves, timeLeft, playSound]);

  const checkMatch = (secondId) => {
    const [firstId] = flipped;

    if (cards[firstId].value === cards[secondId].value) {
      setSolved(prev => [...prev, firstId, secondId]);
      setMatchAnimation([firstId, secondId]);
      setTimeout(() => setMatchAnimation([]), 600);
      setFlipped([]);
      setDisabled(false);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 900);
    }
  };

  const handleClick = (id) => {
    if (disabled || won || gameOver) return;

    playSound(flipAudioRef);

    if (flipped.length === 0) {
      setFlipped([id]);
      return;
    }

    if (flipped.length === 1) {
      setDisabled(true);
      if (id !== flipped[0]) {
        setFlipped(prev => [...prev, id]);
        setMoves(prev => prev + 1);
        checkMatch(id);
      } else {
        setFlipped([]);
        setDisabled(false);
      }
    }
  };

  const isFlipped = (id) => flipped.includes(id) || solved.includes(id);
  const isSolved = (id) => solved.includes(id);
  const isMatchAnimating = (id) => matchAnimation.includes(id);

  const timerPercent = gameStarted ? (timeLeft / calculateTimeLimit(gridSize)) * 100 : 100;
  const movesPercent = gameStarted ? Math.min((moves / minMoves) * 100, 100) : 0;

  return (
    <PageTransition>
      <GameHeader gameName="Memory Game" />
      <div className="mem-page">

        {/* Setup Screen */}
        {!gameStarted && (
          <motion.div
            className="mem-setup glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="mem-setup-icon">🃏</div>
            <h2 className="mem-setup-title">Memory Game</h2>
            <p className="mem-setup-subtitle">Match all pairs before time runs out!</p>

            {/* Grid Size */}
            <div className="mem-setup-controls">
              <div className="mem-control-group">
                <label className="mem-control-label">Grid Size</label>
                <div className="mem-grid-options">
                  {[2, 4, 6].map(size => (
                    <motion.button
                      key={size}
                      className={`mem-grid-btn ${gridSize === size ? 'active' : ''}`}
                      onClick={() => setGridSize(size)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {size}×{size}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Max Moves */}
              <div className="mem-control-group">
                <label className="mem-control-label">Max Moves</label>
                <div className="mem-moves-input-wrap">
                  <motion.button 
                    className="mem-moves-btn"
                    onClick={() => setMinMoves(m => Math.max(1, m - 1))}
                    whileTap={{ scale: 0.9 }}
                  >−</motion.button>
                  <span className="mem-moves-value">{minMoves}</span>
                  <motion.button 
                    className="mem-moves-btn"
                    onClick={() => setMinMoves(m => m + 1)}
                    whileTap={{ scale: 0.9 }}
                  >+</motion.button>
                </div>
              </div>

              {/* Theme */}
              <div className="mem-control-group">
                <label className="mem-control-label">Theme</label>
                <div className="mem-theme-options">
                  {Object.entries(themeLabels).map(([key, { label, icon }]) => (
                    <motion.button
                      key={key}
                      className={`mem-theme-btn ${theme === key ? 'active' : ''}`}
                      onClick={() => setTheme(key)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="mem-theme-btn-icon">{icon}</span>
                      <span className="mem-theme-btn-label">{label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              className="glow-btn mem-start-btn"
              onClick={initializeGame}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Game
            </motion.button>
          </motion.div>
        )}

        {/* Game Screen */}
        {gameStarted && (
          <motion.div
            className="mem-game-area"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Stats Bar */}
            <motion.div
              className="mem-stats glass-card"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="mem-stat-item">
                <div className="mem-stat-header">
                  <span className="mem-stat-icon">⏱️</span>
                  <span className="mem-stat-label">Time</span>
                  <span className="mem-stat-value">{timeLeft}s</span>
                </div>
                <div className="mem-stat-bar">
                  <motion.div
                    className={`mem-stat-fill mem-stat-fill-time ${timerPercent < 25 ? 'danger' : timerPercent < 50 ? 'warning' : ''}`}
                    initial={false}
                    animate={{ width: `${timerPercent}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              <div className="mem-stat-item">
                <div className="mem-stat-header">
                  <span className="mem-stat-icon">👆</span>
                  <span className="mem-stat-label">Moves</span>
                  <span className="mem-stat-value">{moves}/{minMoves}</span>
                </div>
                <div className="mem-stat-bar">
                  <motion.div
                    className={`mem-stat-fill mem-stat-fill-moves ${movesPercent > 80 ? 'danger' : movesPercent > 60 ? 'warning' : ''}`}
                    initial={false}
                    animate={{ width: `${movesPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <div className="mem-stat-score">
                <span className="mem-stat-icon">⭐</span>
                <span className="mem-stat-label">Pairs</span>
                <span className="mem-stat-value">{Math.floor(solved.length / 2)}/{Math.floor(cards.length / 2)}</span>
              </div>
            </motion.div>

            {/* Game Board */}
            <motion.div
              className="mem-board-container glass-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <AnimatePresence>
                {(won || gameOver) && (
                  <motion.div
                    className="mem-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="mem-overlay-content"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.1 }}
                    >
                      <motion.div
                        className="mem-overlay-icon"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.2 }}
                      >
                        {won ? '🏆' : '💔'}
                      </motion.div>

                      <motion.h2
                        className={`mem-overlay-title ${won ? 'gradient-text-accent' : ''}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {won ? 'You Won!' : 'Game Over!'}
                      </motion.h2>

                      {won && (
                        <motion.p
                          className="mem-overlay-score"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          Score: <strong>{score}</strong>
                        </motion.p>
                      )}

                      <motion.p
                        className="mem-overlay-detail"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45 }}
                      >
                        {won 
                          ? `Matched all pairs in ${moves} moves with ${timeLeft}s remaining!`
                          : moves > minMoves 
                            ? `You exceeded the ${minMoves} move limit.` 
                            : 'Time ran out!'}
                      </motion.p>

                      <motion.div
                        className="mem-overlay-actions"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <motion.button
                          className="glow-btn"
                          onClick={initializeGame}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Play Again
                        </motion.button>
                        <motion.button
                          className="btn-secondary"
                          onClick={() => setGameStarted(false)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Change Settings
                        </motion.button>
                        <Link to="/" className="btn-secondary">
                          Back to Hub
                        </Link>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className="mem-grid"
                style={{
                  gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                  maxWidth: `${Math.min(gridSize * 5.5, 36)}rem`,
                }}
              >
                {cards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    className={`mem-card ${isFlipped(card.id) ? 'flipped' : ''} ${isSolved(card.id) ? 'solved' : ''} ${isMatchAnimating(card.id) ? 'match-pop' : ''}`}
                    onClick={() => handleClick(card.id)}
                    initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.03,
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                    }}
                    whileHover={!isFlipped(card.id) && !won && !gameOver ? { scale: 1.08, y: -3 } : {}}
                    whileTap={!isFlipped(card.id) && !won && !gameOver ? { scale: 0.92 } : {}}
                  >
                    <div className="mem-card-inner">
                      <div className="mem-card-front">
                        <span className="mem-card-question">?</span>
                      </div>
                      <div className="mem-card-back">
                        <AnimatePresence>
                          {isFlipped(card.id) && (
                            <motion.span
                              className="mem-card-value"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                            >
                              {card.value}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Bottom Actions */}
            <motion.div
              className="mem-bottom-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                className="btn-secondary"
                onClick={initializeGame}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🔄 Restart
              </motion.button>
              <motion.button
                className="btn-secondary"
                onClick={() => setGameStarted(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⚙️ Settings
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
