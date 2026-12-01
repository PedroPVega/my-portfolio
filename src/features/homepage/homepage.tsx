import EducationSection from '../education/education_section'
import InternshipSection from '../internships/internship_section'
import './homepage.css'

function Homepage() {
  return (
    <section id="center">
      <EducationSection></EducationSection>
      <InternshipSection></InternshipSection>
    </section>
  )
}

export default Homepage
