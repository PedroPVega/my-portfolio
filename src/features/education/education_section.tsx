// src/features/education/education_section.tsx
import EducationCard from './education_card'
import { education } from '../../data/education'
import './education.css'

function EducationSection() {
  return (
    <div id="education-section">
      <h2 className="homepageSectionHeader">
        Studies (<span className="grayText">Masters degree</span>):
      </h2>
      {education.map((syllabus) => (
        <div key={syllabus.name}>
          <EducationCard
            name={syllabus.name}
            faculty={syllabus.faculty}
            degree={syllabus.degree}
            dates={syllabus.dates}
            city={syllabus.city}
          ></EducationCard>
        </div>
      ))}
      <hr className="homepageSectionLines"></hr>
    </div>
  )
}

export default EducationSection
