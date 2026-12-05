// src/features/internships/internship_long.tsx
import { LeftIcon } from '../../components/left_icon'
import { RichText } from '../../components/rich_text'
import { internship_list } from '../../data/internships'
import type { Internship } from '../../types/internship'
import './internships.css'

interface Key {
  setDisplay: React.Dispatch<React.SetStateAction<string>>
  company: string
}

const fallback_internship: Internship = {
  company: 'Error, internship not found',
  team: '-',
  short_description: '-',
  long_description: '-',
  dates: '-',
  city: '-',
  url: '',
  skills: [],
}

function InternshipLong({ setDisplay, company }: Key) {
  let displayed_internship: Internship = fallback_internship
  internship_list.forEach((internship) => {
    if (internship.company === company) {
      displayed_internship = internship
    }
  })

  const title: string = displayed_internship.company + ', ' + displayed_internship.city
  return (
    <div className="internshipLong">
      <div
        className="spacingInLong"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          setDisplay('default')
        }}
      >
        <LeftIcon />
      </div>
      <hr className="homepageSectionLines" />
      <section>
        <div className="spacingInLong">
          <h2>{title}</h2>
          <h3 className="boldText">{displayed_internship.dates}</h3>
        </div>
      </section>
      <hr className="homepageSectionLines" />
      <section>
        <div className="spacingInLong">
          <p>{'Service: ' + displayed_internship.team}</p>
          <span>Skills: </span>
        </div>
      </section>
      <p>
        <RichText text={displayed_internship.long_description} />
      </p>
    </div>
  )
}

export default InternshipLong
