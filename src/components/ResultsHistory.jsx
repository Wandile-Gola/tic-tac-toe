export default function ResultsHistory({ results = [] }) {
  return (
    <div>
      <h3>Game Results</h3>

      {results.length === 0 ? (
        <p>No games played yet</p>
      ) : (
        results.map((result, i) => (
          <p key={i}>{result}</p>
        ))
      )}
    </div>
  );
}