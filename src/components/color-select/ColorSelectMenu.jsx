import { useState } from 'react'
import { COLORS } from '../../constants/COLORS'


export default function ColorSelectMenu({ children, onSelect, defaultColor }) {
  const [open, setOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState(defaultColor || COLORS[0].value)


  function selectColor(colorValue) {
    setSelectedColor(colorValue)
    if(onSelect) onSelect(colorValue)
    setOpen(false)
  }


  return (
    <div className='relative inline-block'>
      <button
        onClick={() => setOpen(!open)}
        className="
          flex px-2 py-3 rounded-full 
          shadow-lg cursor-pointer 
          items-center justify-center bg-white
          w-12 h-12
          sm:w-15 sm:h-15
          sm:text-lg
          "
        style={{
          color: selectedColor,
        }}
      >
        {children}
      </button>
      {open && (
        <ul className="
          absolute bottom-[80%] right-10 bg-white 
          rounded-sm shadow-md
          min-w-[160px]
        ">
          {COLORS.map((color) => (
            <li
              key={color.value}
              className={`hover:bg-gray-400 py-2 px-4 cursor-pointer`}
              onClick={() => selectColor(color.value)}
              style={{
                background: selectedColor === color.value ? '#eee' : '#fff',
              }}
              >
              <div
                className={`
                  inline-block bg-[${color.value}]
                  rounded-full mr-2 align-middle
                  border-gray-500 w-4 h-4`}
                style={{
                  background: color.value,
                }}
              />
              {color.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
