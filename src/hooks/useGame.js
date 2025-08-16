import { useEffect, useState } from "react"
import { PLAYERS } from "../constants/PLAYERS"
import { computeBoard } from "../helpers/compute-board"
import { useTimer } from "./useCountdown"
const CLEAN_BOARD = [['','',''],['','',''],['','','']]

export function useGame(declareWinner) {
  const [actualPlayer, setActualPlayer] = useState(PLAYERS.O)
  const [board, setBoard] = useState([['','',''],['','',''],['','','']])
  const { trigger, timeLeft } = useTimer()
  const makeMove = (line, col) => {
    if(!board[line][col]) {
      setBoard(b => b.with(line, b[line].with(col, actualPlayer)))
      setActualPlayer(p => p === PLAYERS.X ? PLAYERS.O : PLAYERS.X)
      trigger()
    }
  }

  const clearBoard = () => {
    setBoard(CLEAN_BOARD)
    setActualPlayer(PLAYERS.O)
    trigger()
  }

  useEffect(() => {
    const winner = computeBoard(board)
    if(winner) {
      declareWinner(winner)
      setBoard(CLEAN_BOARD)
    }
  }, [board, declareWinner, actualPlayer])

  return {
    board,
    makeMove,
    isTimeOver: timeLeft === 0,
    timeLeft,
    actualPlayer,
    clearBoard
  }
}