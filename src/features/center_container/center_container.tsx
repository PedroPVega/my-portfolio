import { useState } from 'react'
import DefaultDisplay from '../default_display/default_display'
import './center_container.css'

function CenterContainer() {
  const [active_display, setDisplay] = useState('default')

  return (
    <section id="center">
      {active_display === 'default' && <DefaultDisplay setDisplay={setDisplay} />}
      {active_display === 'Atos' && <>Atos was clicked</>}
      {active_display === 'ENSC (Ecole Nationale Supérieure de Cognitique)' && (
        <>ENSC was clicked</>
      )}
      {active_display === 'LIG (Laboratoire Informatique de Grenoble)' && <>LIG was clicked</>}
    </section>
  )
}

export default CenterContainer
