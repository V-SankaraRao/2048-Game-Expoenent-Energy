export function initializeBoard(size) {
  const board = Array.from({ length: size }, () => Array(size).fill(0));
  addRandomTile(board);
  addRandomTile(board);
  return board;
}

export function addRandomTile(board) {
  const emptyTiles = [];
  board.forEach((row, i) =>
    row.forEach((cell, j) => {
      if (cell === 0) emptyTiles.push({ x: i, y: j });
    })
  );

  if (emptyTiles.length === 0) return;

  const { x, y } = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
  board[x][y] = Math.random() < 0.9 ? 2 : 4;
}

export function moveBoard(board, direction) {
  const size = board.length;
  let moved = false;
  let score = 0;
  let newBoard = board.map(row => [...row]);

  const move = (line) => {
    const nonZero = line.filter(n => n !== 0);
    const merged = [];
    let i = 0;
    while (i < nonZero.length) {
      if (nonZero[i] === nonZero[i + 1]) {
        merged.push(nonZero[i] * 2);
        score += nonZero[i] * 2;
        i += 2;
      } else {
        merged.push(nonZero[i]);
        i += 1;
      }
    }
    while (merged.length < size) merged.push(0);
    return merged;
  };

  const rotate = (b) => b[0].map((_, i) => b.map(row => row[i])).reverse();
  const rotateBack = (b) => rotate(rotate(rotate(b))); // 3x = undo rotation

  const processBoard = (boardToProcess, reverseRows = false) =>
    boardToProcess.map((row, i) => {
      const original = reverseRows ? [...row].reverse() : [...row];
      const movedRow = move(original);
      const finalRow = reverseRows ? movedRow.reverse() : movedRow;
      if (!moved && finalRow.some((val, j) => val !== row[j])) moved = true;
      return finalRow;
    });

  if (direction === 'up') {
    newBoard = rotate(newBoard);
    newBoard = processBoard(newBoard);
    newBoard = rotateBack(newBoard);
  } else if (direction === 'down') {
    newBoard = rotate(newBoard);
    newBoard = processBoard(newBoard, true);
    newBoard = rotateBack(newBoard);
  } else if (direction === 'left') {
    newBoard = processBoard(newBoard);
  } else if (direction === 'right') {
    newBoard = processBoard(newBoard, true);
  }

  if (moved) addRandomTile(newBoard);
  return { newBoard, moved, gainedScore: score };
}

export function isGameOver(board) {
  const size = board.length;

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (board[i][j] === 0) return false;
      if (j < size - 1 && board[i][j] === board[i][j + 1]) return false;
      if (i < size - 1 && board[i][j] === board[i + 1][j]) return false;
    }
  }

  return true;
}
