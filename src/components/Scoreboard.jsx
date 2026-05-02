export default function Scoreboard({ scores, playerNames }) {
  return (
    <div>
      <h3>Scoreboard</h3>
      <p>{playerNames.X}: {scores.X}</p>
      <p>{playerNames.O}: {scores.O}</p>
      <p>Draws: {scores.draws}</p>
    </div>
  );
}