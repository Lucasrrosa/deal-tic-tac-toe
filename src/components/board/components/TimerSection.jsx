
export default function TimerSection({timeLeft, isTimeOver}) {
  return (
    <>
      <h1 className="text-2xl">Timer: {timeLeft}</h1>
      {isTimeOver && <span className="text-red-800">Tempo esgotado!</span>}
    </>
    
  )
}
