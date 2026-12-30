import { useState } from 'react'
import DefaultDisplay from '../default_display/default_display'
import InternshipLong from '../internships/internship_long'
import ProjectLong from '../projects/project_long'
import './center_container.css'

function CenterContainer() {
  const [active_display, setDisplay] = useState('default')
  const [company_displayed, setCompany] = useState('null')
  const [project_displayed, setProject] = useState('null')

  return (
    <section id="center">
      {active_display === 'default' && (
        <DefaultDisplay setDisplay={setDisplay} setCompany={setCompany} setProject={setProject} />
      )}
      {active_display === 'internship' && (
        <InternshipLong setDisplay={setDisplay} company={company_displayed} />
      )}
      {active_display === 'project' && (
        <ProjectLong setDisplay={setDisplay} project_name={project_displayed} />
      )}
    </section>
  )
}

export default CenterContainer
