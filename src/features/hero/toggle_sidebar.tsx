import React from 'react'
import { RightIcon } from '../../components/right_icon'
import { LeftIcon } from '../../components/left_icon'
import './toggle_sidebar.css'

interface toggle_sb_setter {
  toggleSidebar: React.Dispatch<React.SetStateAction<boolean>>
  sidebar_active: boolean
}

function ToggleSbButton({ toggleSidebar, sidebar_active }: toggle_sb_setter) {
  return (
    <div
      id="toggle-sidebar"
      role="toggle-sidebar"
      tabIndex={0}
      style={{ cursor: 'pointer' }}
      onClick={() => {
        toggleSidebar((prev) => !prev)
      }}
    >
      {sidebar_active && (
        <>
          <RightIcon /> <p id="text">hide</p>
        </>
      )}
      {!sidebar_active && (
        <>
          <LeftIcon />
          <p id="text">show</p>
        </>
      )}
    </div>
  )
}

export default ToggleSbButton
