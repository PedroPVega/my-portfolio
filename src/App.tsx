import Hero from './features/hero/hero'
import DefaultDisplay from './features/default_display/default_display'
import CompetenciesColumn from './features/competencies/competencies'
import styles from './App.module.css'

function App() {
  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <main id="main">
        <Hero></Hero>
        <div id="content-container">
          <section id="content">
            <CompetenciesColumn></CompetenciesColumn>
            <DefaultDisplay />
          </section>
        </div>
      </main>
    </>
  )
}

export default App
