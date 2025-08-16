import { useAppContext } from "../../hooks/useAppContext"
import { useGame } from "../../hooks/useGame"
import Button from "../Button"
import BoardPosition from "./components/BoardPosition"
import TimerSection from "./components/TimerSection"

export default function Board() {
  const {updateScore} = useAppContext()
  const { board, makeMove, timeLeft, isTimeOver, actualPlayer, clearBoard } = useGame((winner) => updateScore(winner))
  return (
    <div className="flex flex-col items-center gap-1">
      <h1 className="text-2xl">Player turn: {actualPlayer}</h1>
      <TimerSection timeLeft={timeLeft} isTimeOver={isTimeOver} />
      <div
        className="
          grid grid-cols-3 grid-rows-3 
          gap-1 bg-black shadow-xl
          w-[218px]
          sm:w-[292px]
          lg:w-[424px]
        "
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
      <Button onClick={clearBoard}>Clear Board</Button>
    </div>
  )
}
