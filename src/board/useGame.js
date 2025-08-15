import { useEffect, useState } from "react"
const CLEAN_BOARD = [['','',''],['','',''],['','','']]
const Players = {
  ONE: 'X',
  TWO: 'O'
}

const ACTIONS = ['make_move', 'clear_board']

const hasWinner = (board) => {
  for(let i = 0; i < 2; i++){
    if(board[i][0] && board[i][0] === board[i][1] &&  board[i][1] === board[i][2])
      return board[i][0]    
    
    if(board[0][i] && board[0][i] === board[1][i] &&  board[1][i] === board[2][i])
      return board[0][i]
  }
  if(board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2])
    return board[0][0]

  if(board[0][2] && board[0][2] === board[1][1] && board[1][1] === board[0][2])
    return board[0][2]
  
  return null
}

export function useGame(declareWinner) {
  const [actualPlayer, setActualPlayer] = useState(Players.ONE)
  const [board, setBoard] = useState([['','',''],['','',''],['','','']])
  const makeMove = (line, col) => {
    if(!board[line][col]) {
      setBoard(b => b.with(line, b[line].with(col, actualPlayer)))
      setActualPlayer(p => p === Players.ONE ? Players.TWO : Players.ONE)
    }
  }

  useEffect(() => {
    const winner = hasWinner(board)
    if(winner) {
      declareWinner(winner)
      setBoard(CLEAN_BOARD)
    }
  }, [board, declareWinner, actualPlayer])


  return {
    board,
    makeMove
  }
}