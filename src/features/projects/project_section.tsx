// src/features/projects/projects_section.tsx
import ProjectCard from './project_card'
import { project_list } from '../../data/projects'
import SeeMoreButton from '../../components/see_more_button'
import ClickableCard from '../../components/clickable_card'
import './projects.css'
import '../shared/shared.css'

interface project_section_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setProject: React.Dispatch<React.SetStateAction<string>>
  active_display: string
  item_limit: number
}

function ProjectSection({
  setDisplay,
  setProject,
  active_display,
  item_limit,
}: project_section_props) {
  const handleSelectProject = (cardClicked: string) => {
    console.log('Card clicked : ' + cardClicked)
    setDisplay('project')
    setProject(cardClicked)
    console.log('--------------------')
  }
  const visible_list = project_list.slice(0, Math.min(item_limit, project_list.length))

  return (
    <div id="project-section">
      <div className="SectionHeaderContainer">
        <h2 className="homepageSectionHeader">Other projects:</h2>
        {active_display === 'default' && (
          <SeeMoreButton
            setDisplay={setDisplay}
            next_display="all_projects"
            button_text="see more"
          />
        )}
        {active_display === 'all_projects' && (
          <SeeMoreButton setDisplay={setDisplay} next_display="default" button_text="see less" />
        )}
      </div>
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
