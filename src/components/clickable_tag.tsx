import type { ColorValueHex } from '../types/skill'
import './clickable_tag.css'

interface ClickTagProps {
  name: string
  color: ColorValueHex
}

function ClickableTag({ name, color }: ClickTagProps) {
  return (
    <div className="clickableTag" style={{ cursor: 'pointer', borderColor: color }}>
      <p style={{ color }}>{name}</p>
    </div>
  )
}

export default ClickableTag
