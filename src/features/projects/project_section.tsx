// src/features/projects/projects_section.tsx
import ProjectCard from './project_card'
import { project_list } from '../../data/projects'
import ClickableCard from '../../components/clickable_card'
import './projects.css'

interface project_section_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setProject: React.Dispatch<React.SetStateAction<string>>
  item_limit: number
}

function ProjectSection({ setDisplay, setProject, item_limit }: project_section_props) {
  const handleSelectProject = (cardClicked: string) => {
    console.log('Card clicked : ' + cardClicked)
    setDisplay('project')
    setProject(cardClicked)
    console.log('--------------------')
  }
  const visible_list = project_list.slice(0, Math.min(item_limit, project_list.length))

  return (
    <div id="project-section">
      <h2 className="homepageSectionHeader">Other projects:</h2>
      {visible_list.map((project) => (
        <ClickableCard
          onSelect={() => {
            handleSelectProject(project.name)
          }}
        >
          <div key={project.name}>
            <ProjectCard title={project.name} description={project.short_description} />
          </div>
        </ClickableCard>
      ))}
      <hr className="homepageSectionLines"></hr>
    </div>
  )
}

export default ProjectSection
