import { useState } from 'react'
import Hero from './features/hero/hero'
import CenterContainer from './features/center_container/center_container'
import CompetenciesColumn from './features/competencies/competencies'
import Footer from './features/contact/footer'
import styles from './App.module.css'

function App() {
  const [sidebar_active, toggleSidebar] = useState(true)

  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <main id="main">
        <Hero toggleSidebar={toggleSidebar} sidebar_active={sidebar_active} />
        <div id="content-container">
          <section id="content">
            {sidebar_active && <CompetenciesColumn />}
            <CenterContainer />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
