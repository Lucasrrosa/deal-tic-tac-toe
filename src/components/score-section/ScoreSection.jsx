import { useAppContext } from "../../hooks/useAppContext"
import Button from "../Button"
import Score from "./Score"

export default function ScoreSection() {
  const { xColor, oColor, xScore, oScore, dScore, resetScore } = useAppContext()
  return (
    <div className="flex flex-col gap-2 w-full items-center justify-start sm:w-[80%] md:w-[60%] max-w-[400px]">
      <div className="flex flex-row justify-between items-center w-full">
        <h3 className="text-2xl">Score</h3>
        <Button onClick={resetScore}>Reset</Button>
      </div>
      <div className="flex flex-row gap-5 ">
        <Score label="X" score={xScore} color={xColor} />
        <Score label="O" score={oScore} color={oColor} />
        <Score label="Tie" score={dScore} color="gray" />
      </div>
    </div>
  )
}
