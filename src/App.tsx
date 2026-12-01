import Hero from './features/hero/hero'
import DefaultDisplay from './features/default_display/default_display'
import CompetenciesColumn from './features/competencies/competencies'

function App() {
  return (
    <>
      <Hero></Hero>
      <div id="content-container">
        <section id="content">
          <CompetenciesColumn></CompetenciesColumn>
          <DefaultDisplay />
        </section>
      </div>
    </>
  )
}

export default App
