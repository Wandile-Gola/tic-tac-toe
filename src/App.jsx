import { useReducer, useEffect, useState } from "react";
import { gameReducer, initialState } from "./reducer/gameReducer";
import { findBlockingMove, minimaxBestMove } from "./utils/ai";

import Board from "./components/Board";
import Status from "./components/Status";
import History from "./components/History";
import PlayerForm from "./components/PlayerForm";
import Scoreboard from "./components/Scoreboard";
import ResultsHistory from "./components/ResultsHistory";

import "./styles.css";
import "./responsive.css";

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { winner, isDraw, currentPlayer } = state;
  const { gameMode } = state;
  const [gameStarted, setGameStarted] = useState(false);
  const [activeTab, setActiveTab] = useState("results");
  const [menuOpen, setMenuOpen] = useState(false);

  // ⏳ Timer state
  const [timeLeft, setTimeLeft] = useState(10);

  // ⏱️ Countdown logic
  useEffect(() => {
    if (!gameStarted) return; // Don't start timer until first move
    if (winner || isDraw) return;

    if (timeLeft === 0) {
      dispatch({ type: "TIME_UP" });
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, winner, isDraw, gameStarted, dispatch]);

  // 🔄 Reset timer when player changes
  useEffect(() => {
    if (gameStarted) {
      setTimeLeft(10);
    }
  }, [currentPlayer, gameStarted]);

  useEffect(() => {
    if (winner || isDraw) {
      setGameStarted(false);
      setTimeLeft(10);
    }
  }, [winner, isDraw]);

  useEffect(() => {
    if (!(winner || isDraw)) return;

    let canRestart = false;

    const delay = setTimeout(() => {
      canRestart = true;
    }, 200);

    const handleClick = () => {
      if (!canRestart) return;
      dispatch({ type: "PLAY_AGAIN" });
    };

    document.addEventListener("click", handleClick);

    return () => {
      clearTimeout(delay);
      document.removeEventListener("click", handleClick);
    };
  }, [winner, isDraw, dispatch]);

  useEffect(() => {
    if (state.board.some(cell => cell !== null)) {
      setGameStarted(true);
    }
  }, [state.board]);

  useEffect(() => {
    function handleClick(e) {
      if (!menuOpen) return;

      if (!e.target.closest(".sidebar") && !e.target.closest(".menu-btn")) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [menuOpen]);

  useEffect(() => {
    if (state.winner || state.isDraw) return;
    if (state.gameMode === "pvp") return;

    const aiPlayer = "O";
    const humanPlayer = "X";

    // 👉 Only play when it's AI turn
    if (state.currentPlayer !== aiPlayer) return;

    const timer = setTimeout(() => {
      const empty = state.board
        .map((v, i) => (v === null ? i : null))
        .filter(v => v !== null);

      if (empty.length === 0) return;

      let move;

      if (state.gameMode === "easy") {
        move = empty[Math.floor(Math.random() * empty.length)];
      }

      if (state.gameMode === "medium") {
        move =
          findBlockingMove(state.board, aiPlayer, humanPlayer) ??
          empty[Math.floor(Math.random() * empty.length)];
      }

      if (state.gameMode === "hard") {
        move = minimaxBestMove(state.board, aiPlayer, humanPlayer);
      }

      dispatch({ type: "MAKE_MOVE", index: move });
    }, 400); // small delay = feels like thinking

    return () => clearTimeout(timer);
  }, [state.board, state.currentPlayer, state.gameMode, state.winner, state.isDraw]);

  return (
    
    <div className="app">
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      {menuOpen && (
        <div className="sidebar">
          <h2>Game Menu</h2>

          {/* Tabs */}
          <div className="tabs">
            <button
              className={activeTab === "results" ? "active" : ""}
              onClick={() => setActiveTab("results")}
            >
              Results
            </button>

            {/* <button
              className={activeTab === "moves" ? "active" : ""}
              onClick={() => setActiveTab("moves")}
            >
              Moves
            </button> */}
          </div>

          {/* Content Switch */}
          {activeTab === "results" && (
            <>
              {/* <h3>Results History</h3> */}
              <ResultsHistory results={state.resultsHistory} />
            </>
          )}
          
        </div>
      )}

      <h1>Tic Tac Toe</h1>

      {/* Player Setup */}
      <PlayerForm dispatch={dispatch} />

      {/* Timer */}
      <h2>Time Left: {timeLeft}s</h2>

      {/* Game Status */}
      <Status state={state} />

      <div className="mode-selector">
        <button
          className={`game-btn ${gameMode === "pvp" ? "active" : ""}`}
          onClick={() => dispatch({ type: "SET_MODE", mode: "pvp" })}
        >
          2 Player
        </button>

        <button
          className={`game-btn ${gameMode === "easy" ? "active" : ""}`}
          onClick={() => dispatch({ type: "SET_MODE", mode: "easy" })}
        >
          Easy
        </button>

        <button
          className={`game-btn ${gameMode === "medium" ? "active" : ""}`}
          onClick={() => dispatch({ type: "SET_MODE", mode: "medium" })}
        >
          Medium
        </button>

        <button
          className={`game-btn ${gameMode === "hard" ? "active" : ""}`}
          onClick={() => dispatch({ type: "SET_MODE", mode: "hard" })}
        >
          Hard
        </button>
      </div>

      {/* Game Board */}
      <Board
        board={state.board}
        dispatch={dispatch}
        winningLine={state.winningLine}
      />
      {/* Move History */}
      <History history={state.history} dispatch={dispatch} />
  
      {/* Controls */}
      <div className="controls">
        <button onClick={() => dispatch({ type: "RESET" })}>
          Restart
        </button>

        <button onClick={() => dispatch({ type: "UNDO" })}>
          Undo
        </button>

        <button onClick={() => dispatch({ type: "PLAY_AGAIN" })}>
          Play Again
        </button>
      </div>

      {/* Scoreboard */}
      <Scoreboard
        scores={state.scores}
        playerNames={state.playerNames}
      />

    </div>
  );
}

export default App;