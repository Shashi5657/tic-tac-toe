import { motion, AnimatePresence } from 'framer-motion';

export default function Log({ turns }) {
  return (
    <div className="ttt-log">
      <h3 className="ttt-log-title">Game Log</h3>
      <div className="ttt-log-list">
        <AnimatePresence initial={false}>
          {turns.length === 0 && (
            <motion.p
              key="empty"
              className="ttt-log-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              No moves yet — make the first one!
            </motion.p>
          )}
          {turns.map((turn, index) => (
            <motion.div
              key={`${turn.square.row}${turn.square.col}`}
              className="ttt-log-entry"
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <strong>{turn.player}</strong> → Row {turn.square.row + 1}, Col {turn.square.col + 1}
              {index === 0 && <span style={{ marginLeft: '0.4rem', opacity: 0.4, fontSize: '0.7rem' }}>latest</span>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}