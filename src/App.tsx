import Hero from './features/hero/hero'
import Homepage from './features/homepage/homepage'
import CompetenciesColumn from './features/competencies/competencies'

function App() {
  return (
    <>
      <Hero></Hero>
      <div id="content">
        <CompetenciesColumn></CompetenciesColumn>
        <Homepage />
      </div>
    </>
  )
}

export default App
