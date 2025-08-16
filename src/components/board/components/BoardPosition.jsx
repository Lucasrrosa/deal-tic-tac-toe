import { useAppContext } from "../../../hooks/useAppContext"

export default function BoardPosition(props) {
  const {xColor, oColor} = useAppContext()
  const color = props.value ?(props.value === 'X' ? xColor : oColor): 'white'
  return (
    <div
      onClick={props.onClick}
      style={{
        backgroundColor: color,
      }}
      className={`
        w-[72px]
        h-[72px]
        sm:w-[96px]
        sm:h-[96px]
        lg:w-[140px]
        lg:h-[140px]
        flex
        flex-col
        justify-center
        items-center
        text-white
        font-bold
        text-4xl
        ${!props.value ? 'cursor-pointer hover:bg-gray-400': 'cursor-auto'}
      `}>
      {props.value}
    </div>
  )
}
