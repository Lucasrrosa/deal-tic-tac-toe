
export default function Button({onClick, children}) {
  return (
    <button className="
    py-2 px-5 
    rounded-sm shadow-lg
    bg-white hover:bg-gray-100 
    cursor-pointer
    h-fit
    " 
    onClick={onClick}>{children}</button>
  )
}
