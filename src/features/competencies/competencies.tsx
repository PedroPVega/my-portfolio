// src/features/competencies/competencies.tsx
import Sidebar from '../../components/sidebar'
import { competencies } from '../../data/competencies'
import { hero } from '../../data/hero'

function CompetenciesColumn() {
  const languages: string = competencies.prog_languages.join(', ')
  const frameworks: string = competencies.python_frameworks.join(', ')
  const dbs: string = competencies.databases.join(', ')
  const monitoring_tools: string = competencies.monitoring.join(', ')
  const deployment_tools: string = competencies.tools.join(', ')
  const other: string = competencies.others.join(', ')

  return (
    <Sidebar>
      <div>Nationality: {hero.nationality}</div>
      <br />
      <div>
        Tech stack:
        <p>Fluent in: {languages}</p>
        <p>Python Frameworks: {frameworks}</p>
        <p>Databases: {dbs}</p>
        <p>Monitoring tools: {monitoring_tools}</p>
        <p>Deployment tools: {deployment_tools}</p>
        <p>Other know-how's: {other}</p>
      </div>
      <br />
      <div>
        Soft skills:
        <p>{competencies.fluency}</p>
        <p>{competencies.management}</p>
        <p>{competencies.engagements}</p>
        <p>{competencies.qualities}</p>
      </div>
    </Sidebar>
  )
}

export default CompetenciesColumn
