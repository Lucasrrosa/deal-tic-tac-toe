import { useAppContext } from '../../hooks/useAppContext'
import ColorSelectMenu from './ColorSelectMenu'

export default function ColorSelector() {
  const { oColor, setOColor, xColor, setXColor } = useAppContext()
  return (
    <div className="absolute bottom-10 right-10 flex flex-col gap-2">
      <ColorSelectMenu onSelect={setXColor} defaultColor={xColor}>X</ColorSelectMenu>
      <ColorSelectMenu onSelect={setOColor} defaultColor={oColor}>O</ColorSelectMenu>
    </div>
  )
}
