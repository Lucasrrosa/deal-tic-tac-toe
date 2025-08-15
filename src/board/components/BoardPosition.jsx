
export default function BoardPosition(props) {
  return (
    <div
      onClick={props.onClick}
      className={`
        w-48
        h-48
        flex
        flex-col
        justify-center
        items-center
        text-4xl
        bg-blue-300
        cursor-pointer
        ${!props.value ? 'hover:bg-blue-500 cursor-none': ''}
      `}>
      {props.value}
    </div>
  )
}
