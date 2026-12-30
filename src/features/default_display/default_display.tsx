import EducationSection from '../education/education_section'
import InternshipSection from '../internships/internship_section'
import ProjectSection from '../projects/project_section'
import './default_display.css'

const DEFAULT_PROJECTS = 2
const DEFAULT_EXPERIENCES = 2

interface default_display_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setCompany: React.Dispatch<React.SetStateAction<string>>
  setProject: React.Dispatch<React.SetStateAction<string>>
}

function DefaultDisplay({ setDisplay, setCompany, setProject }: default_display_props) {
  return (
    <>
      <EducationSection />
      <InternshipSection
        setDisplay={setDisplay}
        setCompany={setCompany}
        item_limit={DEFAULT_EXPERIENCES}
      />
      <ProjectSection
        setDisplay={setDisplay}
        setProject={setProject}
        item_limit={DEFAULT_PROJECTS}
      />
    </>
  )
}

export default DefaultDisplay
