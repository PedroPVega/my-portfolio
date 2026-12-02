// src/features/education/education.tsx
import { RichText } from '../../components/rich_text'

interface CardProps {
  name: string
  faculty: string
  degree: string
  dates: string
  city: string
}

function EducationCard({ name, faculty, degree, dates, city }: CardProps) {
  const paragraph: string = faculty + ', ' + degree + ', ' + city
  return (
    <div className="educationCard">
      <h3>{dates + ': ' + name}</h3>
      <p>
        <RichText text={paragraph}></RichText>
      </p>
    </div>
  )
}

export default EducationCard
