export default function Status({ state }) {
  const { winner, isDraw, playerNames } = state;

  if (!winner && !isDraw) {
    return <h2>Next Player: {playerNames[state.currentPlayer]}</h2>;
  }

  return (
    <div className="status-overlay">
      {winner && <h2>🏆 Winner: {playerNames[winner]}</h2>}
      {isDraw && <h2>🤝 Draw Game!</h2>}
      <p>Click Play Again</p>
    </div>
  );
}