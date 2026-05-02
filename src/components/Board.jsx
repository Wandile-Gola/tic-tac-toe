import Square from "./Square";

export default function Board({ board, dispatch, winningLine }) {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          isWinning={winningLine?.includes(index)}
          onClick={() => dispatch({ type: "MAKE_MOVE", index })}
        />
      ))}
    </div>
  );
}