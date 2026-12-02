// src/features/internships/internship.tsx
import { RichText } from '../../components/rich_text'

interface CardProps {
  title: string
  description: string
  dates: string
}

function InternshipCard({ title, description, dates }: CardProps) {
  return (
    <div className="internshipCard">
      <section>
        <h3>{title}</h3>
        <span className="boldText">{dates}</span>
      </section>
      <p>
        <RichText text={description}></RichText>
      </p>
    </div>
  )
}

export default InternshipCard
