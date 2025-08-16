import { useEffect, useState } from "react"

export const useTimer = (time = 5) => {
  const [timeLeft, setTimeLeft] = useState(time)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [isRunning, timeLeft])


  const trigger = () => {
    setTimeLeft(time)
    setIsRunning(true)
  }

  return { trigger, timeLeft, isRunning }
}