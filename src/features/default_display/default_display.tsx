import EducationSection from '../education/education_section'
import InternshipSection from '../internships/internship_section'
import './default_display.css'

function DefaultDisplay() {
  return (
    <section id="center">
      <EducationSection></EducationSection>
      <InternshipSection></InternshipSection>
    </section>
  )
}

export default DefaultDisplay
