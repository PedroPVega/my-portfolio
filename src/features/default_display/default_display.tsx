import EducationSection from '../education/education_section'
import InternshipSection from '../internships/internship_section'
import ProjectSection from '../projects/project_section'
import './default_display.css'

interface default_display_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
}

function DefaultDisplay({ setDisplay }: default_display_props) {
  return (
    <>
      <EducationSection />
      <InternshipSection setDisplay={setDisplay} />
      <ProjectSection />
    </>
  )
}

export default DefaultDisplay
