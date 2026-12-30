import ClickableTag from '../../components/clickable_tag.tsx'
import { LeftIcon } from '../../components/left_icon'
import { RichText } from '../../components/rich_text.tsx'
import { project_list } from '../../data/projects'
import { skill_list } from '../../data/skills'
import type { Project } from '../../types/project'
import type { Skill } from '../../types/skill.ts'

interface Key {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  project_name: string
}

const fallback_project: Project = {
  name: 'Error, project not found',
  kind: 'Personal project',
  members: '0',
  short_description: '-',
  long_description: '-',
  skills: [],
}

function ProjectLong({ setDisplay, project_name }: Key) {
  // Assign a fallback project object in case of missnaming a variable
  let displayed_project: Project = fallback_project

  // Search for the correct project to display in the list of projects
  project_list.forEach((project) => {
    if (project.name === project_name) {
      displayed_project = project
    }
  })

  // Load all skills by iterating over all available skills
  const loaded_skills: Skill[] = []
  skill_list.forEach((skill) => {
    if (displayed_project.skills.includes(skill.name)) {
      loaded_skills.push(skill)
    }
  })

  return (
    <div className="projectLong">
      <div
        className="spacingInLong"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          setDisplay('default')
        }}
      >
        <LeftIcon />
      </div>
      <hr className="homepageSectionLines" />
      <section>
        <div className="spacingInLong">
          <h2>{displayed_project.name}</h2>
          <h3>{'Number of participants: ' + displayed_project.members}</h3>
        </div>
      </section>
      <hr className="homepageSectionLines" />
      <section>
        <div className="spacingInLong">
          <div>
            <span className="boldText">{displayed_project.kind}</span>
            <br />
            <span className="boldText">Learned and/or used skills: </span>
            <div id="skill-list-container">
              {loaded_skills.map((skill) => (
                <div key={skill.name}>
                  <ClickableTag name={skill.name} color={skill.brand_color} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <p id="long-project-description-container">
        <RichText text={displayed_project.long_description} />
      </p>
      <hr className="homepageSectionLines" />
      <div>
        <ul>
          {displayed_project.live_url && (
            <li className="hyperlinkContainer">
              <a href={displayed_project.live_url}>Click here to visit</a>
            </li>
          )}
          {displayed_project.source_code && (
            <li className="hyperlinkContainer">
              <a href={displayed_project.source_code}>Source code</a>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default ProjectLong
