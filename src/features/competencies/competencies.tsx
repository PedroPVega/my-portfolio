// src/features/competencies/competencies.tsx
import Sidebar from '../../components/sidebar'
import { competencies } from '../../data/competencies'
import { hero } from '../../data/hero'
import { RichText } from '../../components/rich_text'
import './competencies.css'

function CompetenciesColumn() {
  const languages: string = competencies.prog_languages.join(', ')
  const frameworks: string = competencies.python_frameworks.join(', ')
  const dbs: string = competencies.databases.join(', ')
  const monitoring_tools: string = competencies.monitoring.join(', ')
  const deployment_tools: string = competencies.tools.join(', ')
  const other: string = competencies.others.join(', ')

  return (
    <Sidebar>
      <div id="nationality-container">
        <span className="competenceCategoryFont">Nationality:</span> {hero.nationality}
      </div>
      <br />
      <div id="tech-stack-container">
        <span className="competenceCategoryFont">Tech stack:</span>
        <div className="indentedSection">
          <p>
            Fluent in: <RichText text={languages}></RichText>
          </p>
          <p>
            Python Frameworks: <RichText text={frameworks}></RichText>
          </p>
          <p>
            Databases: <RichText text={dbs}></RichText>
          </p>
          <p>
            Monitoring tools: <RichText text={monitoring_tools}></RichText>
          </p>
          <p>
            Deployment tools: <RichText text={deployment_tools}></RichText>
          </p>
          <p>
            Other know-how's: <RichText text={other}></RichText>
          </p>
        </div>
      </div>
      <br />
      <div id="soft-skills-container">
        <span className="competenceCategoryFont">Soft skills:</span>
        <div className="indentedSection">
          <p>
            <RichText text={competencies.fluency}></RichText>
          </p>
          <p>
            <RichText text={competencies.management}></RichText>
          </p>
          <p>
            <RichText text={competencies.engagements}></RichText>
          </p>
          <p>
            <RichText text={competencies.qualities}></RichText>
          </p>
        </div>
      </div>
    </Sidebar>
  )
}

export default CompetenciesColumn
