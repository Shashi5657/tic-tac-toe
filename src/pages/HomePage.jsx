import { motion } from 'framer-motion';
import GameCard from '../components/GameCard';
import PageTransition from '../components/PageTransition';
import './HomePage.css';

export default function HomePage() {
  return (
    <PageTransition>
      <div className="home-page">
        {/* Hero Section */}
        <section className="hero">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="hero-badge-icon">🎮</span>
            <span>Premium Gaming Platform</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Welcome to <span className="gradient-text">Game Hub</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            Choose a game and let the challenge begin.
          </motion.p>

          {/* Decorative floating elements */}
          <div className="hero-decoration" aria-hidden="true">
            <motion.div
              className="hero-float hero-float-1"
              animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >✦</motion.div>
            <motion.div
              className="hero-float hero-float-2"
              animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            >◆</motion.div>
            <motion.div
              className="hero-float hero-float-3"
              animate={{ y: [-8, 12, -8], scale: [1, 1.2, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >✧</motion.div>
          </div>
        </section>

        {/* Game Cards Section */}
        <section className="games-section">
          <motion.h2
            className="games-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Choose Your Game
          </motion.h2>

          <div className="games-grid">
            <GameCard
              title="Tic-Tac-Toe"
              description="The classic battle of X's and O's. Challenge a friend in this timeless strategy game."
              icon="⚔️"
              to="/tic-tac-toe"
              accentColor="var(--purple)"
              delay={0.55}
            />
            <GameCard
              title="Mind Game"
              description="Think of a number and watch as the computer reads your mind. Can you outsmart the algorithm?"
              icon="🧠"
              to="/mind-game"
              accentColor="var(--cyan)"
              delay={0.7}
            />
            <GameCard
              title="Memory Game"
              description="Flip cards, find matching pairs, and race against the clock. Test your memory with multiple themes!"
              icon="🃏"
              to="/memory-game"
              accentColor="var(--pink)"
              delay={0.85}
            />
          </div>
        </section>

        {/* Footer */}
        <motion.footer
          className="home-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p>Built with React • Framer Motion • GSAP</p>
        </motion.footer>
      </div>
    </PageTransition>
  );
}
