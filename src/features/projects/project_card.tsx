// src/features/projects/project_card.tsx
import { RichText } from '../../components/rich_text'
import './projects.css'

interface CardProps {
  title: string
  description: string
}

function ProjectCard({ title, description }: CardProps) {
  return (
    <div className="projectCard">
      <h3>{title}</h3>
      <p>
        <RichText text={description}></RichText>
      </p>
    </div>
  )
}

export default ProjectCard
