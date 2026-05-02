import { useState } from "react";

export default function PlayerForm({ dispatch }) {
  const [xName, setXName] = useState("");
  const [oName, setOName] = useState("");

  const handleSubmit = () => {
    dispatch({
      type: "SET_PLAYER_NAMES",
      payload: {
        X: xName || "Player X",
        O: oName || "Player O",
      },
    });
  };

  return (
    <div>
      <input
        placeholder="Player X name"
        value={xName}
        onChange={(e) => setXName(e.target.value)}
      />

      <input
        placeholder="Player O name"
        value={oName}
        onChange={(e) => setOName(e.target.value)}
      />

      <button className="game-btn" onClick={handleSubmit}>Set Names</button>
    </div>
  );
}