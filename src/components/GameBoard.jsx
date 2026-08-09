import { motion } from 'framer-motion';

export default function GameBoard({ onSelectSquare, board, winningCells, disabled }) {
  function isWinningCell(rowIndex, colIndex) {
    if (!winningCells) return false;
    return winningCells.some(cell => cell.row === rowIndex && cell.col === colIndex);
  }

  return (
    <div className="ttt-board">
      {board.map((row, rowIndex) =>
        row.map((playerSymbol, colIndex) => {
          const isWinning = isWinningCell(rowIndex, colIndex);
          const isFilled = playerSymbol !== null;

          return (
            <motion.button
              key={`${rowIndex}-${colIndex}`}
              className={`ttt-cell${isFilled ? ' ttt-cell-filled' : ''}${isWinning ? ' ttt-cell-winning' : ''}`}
              onClick={() => onSelectSquare(rowIndex, colIndex)}
              disabled={isFilled || disabled}
              whileHover={!isFilled && !disabled ? { scale: 1.05 } : {}}
              whileTap={!isFilled && !disabled ? { scale: 0.93 } : {}}
            >
              {playerSymbol && (
                <motion.span
                  className={`cell-symbol symbol-${playerSymbol.toLowerCase()}`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isWinning 
                    ? { scale: [1, 1.2, 1], rotate: 0 } 
                    : { scale: 1, rotate: 0 }
                  }
                  transition={isWinning 
                    ? { duration: 0.6, repeat: Infinity, repeatDelay: 1.5 } 
                    : { type: 'spring', stiffness: 300, damping: 15 }
                  }
                >
                  {playerSymbol}
                </motion.span>
              )}
            </motion.button>
          );
        })
      )}
    </div>
  );
}
