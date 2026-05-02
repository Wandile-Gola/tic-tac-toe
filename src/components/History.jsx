export default function History({ history, dispatch }) {
  return (
    <div className="history">
      <h3>Move History</h3>

      {history.map((_, index) => (
        <button
          key={index}
          onClick={() => dispatch({ type: "JUMP_TO", index })}
        >
          Go to Move #{index + 1}
        </button>
      ))}
    </div>
  );
}