import { useState } from 'react'
import DefaultDisplay from '../default_display/default_display'
import InternshipLong from '../internships/internship_long'
import './center_container.css'

function CenterContainer() {
  const [active_display, setDisplay] = useState('default')

  return (
    <section id="center">
      {active_display === 'default' && <DefaultDisplay setDisplay={setDisplay} />}
      {active_display != 'default' && (
        <InternshipLong setDisplay={setDisplay} company={active_display} />
      )}
    </section>
  )
}

export default CenterContainer
