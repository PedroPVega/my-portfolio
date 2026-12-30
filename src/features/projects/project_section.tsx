// src/features/projects/projects_section.tsx
import ProjectCard from './project_card'
import { project_list } from '../../data/projects'
import ClickableCard from '../../components/clickable_card'
import './projects.css'

interface project_section_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setProject: React.Dispatch<React.SetStateAction<string>>
}

function ProjectSection({ setDisplay, setProject }: project_section_props) {
  const handleSelectProject = (cardClicked: string) => {
    console.log('Card clicked : ' + cardClicked)
    setDisplay('project')
    setProject(cardClicked)
    console.log('--------------------')
  }
  return (
    <div id="project-section">
      <h2 className="homepageSectionHeader">Other projects:</h2>
      {project_list.map((project) => (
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
