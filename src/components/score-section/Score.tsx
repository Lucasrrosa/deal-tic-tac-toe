
export default function Score({label, score, color}) {
  return (
    <div className='flex flex-col gap-1'>
      <h3 className="text-2xl" style={{ color }}>{label}: {score}</h3>
    </div>
  )
}
