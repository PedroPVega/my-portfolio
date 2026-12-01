// src/features/internships/internship_section.tsx
import InternshipCard from './internship'
import ClickableCard from '../../components/clickable_card'
import { internship_list } from '../../data/internships'
import './internships.css'

function InternshipSection() {
  const handleSelectInternship = () => {
    console.log('Card clicked')
  }

  return (
    <div id="internship-section">
      <h2 className="homepageSectionHeader">Work Experiences:</h2>
      {internship_list.map((internship) => (
        <div key={internship.company}>
          <ClickableCard onSelect={handleSelectInternship}>
            <InternshipCard
              title={internship.company}
              description={internship.short_description}
              dates={internship.dates}
            ></InternshipCard>
          </ClickableCard>
          <hr className="homepageSectionLines"></hr>
        </div>
      ))}
    </div>
  )
}

export default InternshipSection
