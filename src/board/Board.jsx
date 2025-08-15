import BoardPosition from "./components/BoardPosition"
import { useGame } from "./useGame"

export default function Board() {
  const { board, makeMove } = useGame((winner) =>
    console.log(`Winner: ${winner}`)
  )
  return (
    <div
      className=" grid grid-cols-3 grid-rows-3 gap-1 bg-black"
    >
      {board.map((line, l) => (
        line.map((col, c) => (
          <BoardPosition
            key={`board-position-${l}-${c}`}
            value={col}
            onClick={() => makeMove(l,c)}
          />
        ))
      ))}
    </div>
  )
}
