import { useState } from 'react'
import { COLORS } from '../constants/COLORS'
import { PLAYERS } from '../constants/PLAYERS'
import { AppContext } from './AppContext'

export default function AppContextProvider({ children }) {
  const [oColor, setOColor] = useState(COLORS[0].value)
  const [xColor, setXColor] = useState(COLORS[3].value)
  const [xScore, setXScore] = useState(0)
  const [oScore, setOScore] = useState(0)
  const [dScore, setDScore] = useState(0)
  
  const updateScore = (winner) => {
    if(winner === PLAYERS.O)
      setOScore(score => score + 1)
    else if(winner === PLAYERS.X)
      setXScore(score => score + 1)
    else
      setDScore(score => score + 1)
  }
    
  const resetScore = () => {
    setOScore(0)
    setXScore(0)
    setDScore(0)
  }

  return (
    <AppContext
      value={{ oColor, setOColor, xColor, setXColor, xScore, oScore, dScore, updateScore, resetScore }}
    >
      {children}
    </AppContext>
  )
}
