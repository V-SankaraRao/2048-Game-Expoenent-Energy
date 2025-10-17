import React, { useEffect, useState } from 'react';
import './App.css';
import { initializeBoard, moveBoard, isGameOver } from './gameLogic';

const BOARD_SIZE = 4;

function App() {
  const [board, setBoard] = useState(initializeBoard(BOARD_SIZE));
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) return;

      let direction = null;
      switch (e.key) {
        case 'ArrowUp': direction = 'up'; break;
        case 'ArrowDown': direction = 'down'; break;
        case 'ArrowLeft': direction = 'left'; break;
        case 'ArrowRight': direction = 'right'; break;
        default: return;
      }

      const { newBoard, moved, gainedScore } = moveBoard(board, direction);
      if (moved) {
  setBoard(newBoard);
  setScore(prev => prev + gainedScore);
  if (isGameOver(newBoard)) {
    setGameOver(true);
  }
}

    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [board, score, gameOver]);

  const restartGame = () => {
    setBoard(initializeBoard(BOARD_SIZE));
    setScore(0);
    setGameOver(false);
  };

  return (
    <div className="container">
  <h1>2048 Game</h1>
  
  <div className="controls">
    <div className="score">Score: {score}</div>
    <button onClick={restartGame} className="restart-button">Restart</button>
  </div>
  
  <div className="board">
    {board.map((row, i) =>
      <div key={i} className="row">
        {row.map((cell, j) => (
          <div key={`${i}-${j}`} className={`tile tile-${cell}`}>
            {cell !== 0 ? cell : ''}
          </div>
        ))}
      </div>
    )}
  </div>
  
  {gameOver && <div className="game-over">Game Over</div>}
</div>

  );
}

export default App;
