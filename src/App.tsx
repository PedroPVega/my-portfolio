import Hero from './features/hero/hero'
import EducationSection from './features/education/education_section'
import InternshipSection from './features/internships/internship_section'
import CompetenciesColumn from './features/competencies/competencies'

function App() {
  return (
    <>
      <Hero></Hero>
      <CompetenciesColumn></CompetenciesColumn>
      <section id="center">
        <EducationSection></EducationSection>
        <InternshipSection></InternshipSection>
      </section>
    </>
  )
}

export default App
