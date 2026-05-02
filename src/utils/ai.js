export function findBlockingMove(board, ai, human) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let line of lines) {
    const [a,b,c] = line;
    const values = [board[a], board[b], board[c]];

    if (values.filter(v => v === human).length === 2 &&
        values.includes(null)) {
      return line[values.indexOf(null)];
    }
  }

  return null;
}

export function minimaxBestMove(board, ai, human) {
  const empty = board
    .map((v,i) => v === null ? i : null)
    .filter(v => v !== null);

  let bestScore = -Infinity;
  let bestMove = null;

  for (let i of empty) {
    board[i] = ai;
    let score = minimax(board, 0, false, ai, human);
    board[i] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }

  return bestMove;
}

function minimax(board, depth, isMax, ai, human) {
  const winner = checkWinnerSimple(board);

  if (winner === ai) return 10 - depth;
  if (winner === human) return depth - 10;
  if (board.every(cell => cell)) return 0;

  const empty = board
    .map((v,i) => v === null ? i : null)
    .filter(v => v !== null);

  if (isMax) {
    let best = -Infinity;

    for (let i of empty) {
      board[i] = ai;
      best = Math.max(best, minimax(board, depth + 1, false, ai, human));
      board[i] = null;
    }

    return best;
  } else {
    let best = Infinity;

    for (let i of empty) {
      board[i] = human;
      best = Math.min(best, minimax(board, depth + 1, true, ai, human));
      board[i] = null;
    }

    return best;
  }
}

function checkWinnerSimple(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}