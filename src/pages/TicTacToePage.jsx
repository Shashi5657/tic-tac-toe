import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import GameHeader from '../components/GameHeader';
import PageTransition from '../components/PageTransition';
import GameBoard from '../components/GameBoard';
import Player from '../components/Player';
import Log from '../components/Log';
import GameOver from '../components/GameOver';
import { WINNING_COMBINATIONS } from '../winning-combinations';
import './TicTacToePage.css';

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }
  return currentPlayer;
}

function deriveWinningCells(gameBoard) {
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      return combination.map(c => ({ row: c.row, col: c.column }));
    }
  }
  return null;
}

export default function TicTacToePage() {
  const [players, setPlayers] = useState({ X: 'Player 1', O: 'Player 2' });
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);

  let gameBoard = [...initialGameBoard.map((array) => [...array])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }

  const winningCells = deriveWinningCells(gameBoard);
  let winner;
  if (winningCells) {
    winner = players[gameBoard[winningCells[0].row][winningCells[0].col]];
  }

  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];

      // Check if this move wins — trigger confetti
      const newBoard = [...initialGameBoard.map((a) => [...a])];
      for (const turn of updatedTurns) {
        newBoard[turn.square.row][turn.square.col] = turn.player;
      }
      const newWinning = deriveWinningCells(newBoard);
      if (newWinning) {
        setTimeout(() => {
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#7c3aed', '#06b6d4', '#ec4899', '#6366f1', '#3b82f6'],
          });
        }, 300);
      }

      return updatedTurns;
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prevPlayers) => ({
      ...prevPlayers,
      [symbol]: newName,
    }));
  }

  return (
    <PageTransition>
      <GameHeader gameName="Tic-Tac-Toe" />
      <div className="ttt-page">
        <motion.div
          className="ttt-container glass-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="ttt-players">
            <Player
              initialName="Player 1"
              symbol="X"
              isActive={activePlayer === 'X' && !winner && !hasDraw}
              onChangeName={handlePlayerNameChange}
            />
            <div className="ttt-vs">VS</div>
            <Player
              initialName="Player 2"
              symbol="O"
              isActive={activePlayer === 'O' && !winner && !hasDraw}
              onChangeName={handlePlayerNameChange}
            />
          </div>

          <div className="ttt-board-wrapper">
            <AnimatePresence>
              {(winner || hasDraw) && (
                <GameOver
                  winner={winner}
                  hasDraw={hasDraw}
                  onRestart={handleRestart}
                />
              )}
            </AnimatePresence>
            <GameBoard
              onSelectSquare={handleSelectSquare}
              board={gameBoard}
              winningCells={winningCells}
              disabled={!!winner || hasDraw}
            />
          </div>
        </motion.div>

        <motion.div
          className="ttt-log-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Log turns={gameTurns} />
        </motion.div>
      </div>
    </PageTransition>
  );
}
