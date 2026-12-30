// src/features/internships/internship_section.tsx
import InternshipCard from './internship'
import SeeMoreButton from '../../components/see_more_button'
import ClickableCard from '../../components/clickable_card'
import { internship_list } from '../../data/internships'
import './internships.css'
import '../shared/shared.css'

interface internship_section_props {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  setCompany: React.Dispatch<React.SetStateAction<string>>
  active_display: string
  item_limit: number
}

function InternshipSection({
  setDisplay,
  setCompany,
  active_display,
  item_limit,
}: internship_section_props) {
  const handleSelectInternship = (cardClicked: string) => {
    console.log('Card clicked : ' + cardClicked)
    setDisplay('internship')
    setCompany(cardClicked)
    console.log('--------------------')
  }
  const visible_list = internship_list.slice(0, Math.min(item_limit, internship_list.length))

  return (
    <div id="internship-section">
      <div className="SectionHeaderContainer">
        <h2 className="homepageSectionHeader">Work Experiences:</h2>
        {active_display === 'default' && (
          <SeeMoreButton
            setDisplay={setDisplay}
            next_display="all_internships"
            button_text="see more"
          />
        )}
        {active_display === 'all_internships' && (
          <SeeMoreButton setDisplay={setDisplay} next_display="default" button_text="see less" />
        )}
      </div>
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
