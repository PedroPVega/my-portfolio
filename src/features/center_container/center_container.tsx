import { useState } from 'react'
import DefaultDisplay from '../default_display/default_display'
import InternshipSection from '../internships/internship_section'
import InternshipLong from '../internships/internship_long'
import ProjectLong from '../projects/project_long'
import './center_container.css'
import ProjectSection from '../projects/project_section'

const MAX_PROJECTS = 10
const MAX_EXPERIENCES = 6

function CenterContainer() {
  const [active_display, setDisplay] = useState('default')
  const [company_displayed, setCompany] = useState('null')
  const [project_displayed, setProject] = useState('null')

  return (
    <section id="center">
      {active_display === 'default' && (
        <DefaultDisplay
          setDisplay={setDisplay}
          setCompany={setCompany}
          setProject={setProject}
          active_display={active_display}
        />
      )}
      {active_display === 'internship' && (
        <InternshipLong setDisplay={setDisplay} company={company_displayed} />
      )}
      {active_display === 'all_internships' && (
        <InternshipSection
          setDisplay={setDisplay}
          setCompany={setCompany}
          active_display={active_display}
          item_limit={MAX_EXPERIENCES}
        />
      )}
      {active_display === 'project' && (
        <ProjectLong setDisplay={setDisplay} project_name={project_displayed} />
      )}
      {active_display === 'all_projects' && (
        <ProjectSection
          setDisplay={setDisplay}
          setProject={setProject}
          active_display={active_display}
          item_limit={MAX_PROJECTS}
        />
      )}
    </section>
  )
}

export default CenterContainer
