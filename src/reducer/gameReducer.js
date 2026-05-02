export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  winningLine: null,
  isDraw: false,
  history: [],
  gameMode: "pvp",

  playerNames: {
    X: "Player X",
    O: "Player O",
  },

  scores: {
    X: 0,
    O: 0,
    draws: 0,
  },

  resultsHistory: [],
};

export function gameReducer(state, action) {
  switch (action.type) {
    case "MAKE_MOVE": {
        const { index } = action;

        if (state.board[index] || state.winner) return state;

        const newBoard = [...state.board];
        newBoard[index] = state.currentPlayer;

        const result = calculateWinner(newBoard);

        const winner = result ? result.player : null;
        const winningLine = result ? result.line : null;
        const isDraw = !winner && newBoard.every(cell => cell !== null);

        let scores = { ...state.scores };
        let resultsHistory = [...state.resultsHistory];

        if (winner) {
            scores[winner] += 1;
            resultsHistory.push(`${state.playerNames[winner]} won`);
        } else if (isDraw) {
            scores.draws += 1;
            resultsHistory.push("Draw");
        }

        return {
            ...state,
            board: newBoard,
            currentPlayer: state.currentPlayer === "X" ? "O" : "X",
            winner,
            winningLine,
            isDraw,
            history: [...state.history, newBoard],
            scores,
            resultsHistory,
        };
    }

    case "SET_PLAYER_NAMES": {
        return {
            ...state,  
            playerNames: action.payload,
        };
    }

    case "SET_MODE":
      return {
        ...state,
        gameMode: action.mode,
      };

    case "UNDO": {
      if (state.history.length === 0) return state;

      const history = [...state.history];
      history.pop();

      const previousBoard =
        history[history.length - 1] || Array(9).fill(null);

      return {
        ...state,
        board: previousBoard,
        currentPlayer: state.currentPlayer === "X" ? "O" : "X",
        winner: null,
        isDraw: false,
        
        history,
      };
    }

    case "RESET":
      return {
        ...initialState
      };

    case "JUMP_TO": {
      const { index } = action;
      const board = state.history[index];

      return {
        ...state,
        board,
        history: state.history.slice(0, index + 1),
        winner: null,
        isDraw: false,
      };
    }

    case "TIME_UP": {
      const loser = state.currentPlayer;
      const winner = loser === "X" ? "O" : "X";

      let scores = { ...state.scores };
      let resultsHistory = [...state.resultsHistory];

      scores[winner] += 1;
      resultsHistory.push(`${state.playerNames[winner]} won (timeout)`);

      return {
        ...state,
        board: Array(9).fill(null),
        currentPlayer: "X",
        winner,
        isDraw: false,
        winningLine: null,
        scores,
        resultsHistory,
        history: [],
      };
    }

    case "PLAY_AGAIN":
      return {
        ...initialState,
        scores: state.scores,
        playerNames: state.playerNames,
        resultsHistory: state.resultsHistory,
      };

    default:
      return state;
  }
}

// Winner logic
function calculateWinner(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let line of lines) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line};
    }
  }

  return null;
}