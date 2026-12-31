import React from 'react'
import { ThreeDotsIcon } from './three_dots_icon'
import './see_more_button.css'

interface see_more_button_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  next_display: string
  button_text: string
}

function SeeMoreButton({ setDisplay, next_display, button_text }: see_more_button_props) {
  return (
    <div
      className="seeMoreButton"
      tabIndex={0}
      style={{ cursor: 'pointer' }}
      onClick={() => {
        setDisplay(next_display)
      }}
    >
      <ThreeDotsIcon />
      <span className="thinText">{button_text}</span>
    </div>
  )
}

export default SeeMoreButton
