// src/features/internships/internship_section.tsx
import InternshipCard from './internship'
import ClickableCard from '../../components/clickable_card'
import { internship_list } from '../../data/internships'
import './internships.css'

interface internship_section_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setCompany: React.Dispatch<React.SetStateAction<string>>
  item_limit: number
}

function InternshipSection({ setDisplay, setCompany, item_limit }: internship_section_props) {
  const handleSelectInternship = (cardClicked: string) => {
    console.log('Card clicked : ' + cardClicked)
    setDisplay('internship')
    setCompany(cardClicked)
    console.log('--------------------')
  }
  const visible_list = internship_list.slice(0, Math.min(item_limit, internship_list.length))

  return (
    <div id="internship-section">
      <h2 className="homepageSectionHeader">Work Experiences:</h2>
      {visible_list.map((internship) => (
        <div key={internship.company}>
          <ClickableCard
            onSelect={() => {
              handleSelectInternship(internship.company)
            }}
          >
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
