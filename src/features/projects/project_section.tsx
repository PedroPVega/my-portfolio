// src/features/projects/projects_section.tsx
import ProjectCard from './project_card'
import { project_list } from '../../data/projects'
import './projects.css'

function ProjectSection() {
  return (
    <div id="project-section">
      <h2 className="homepageSectionHeader">Other projects:</h2>
      {project_list.map((project) => (
        <div key={project.name}>
          <ProjectCard title={project.name} description={project.short_description} />
        </div>
      ))}
      <hr className="homepageSectionLines"></hr>
    </div>
  )
}

export default ProjectSection
