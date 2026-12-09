// src/features/internships/internship_long.tsx
import { LeftIcon } from '../../components/left_icon'
import { RichText } from '../../components/rich_text'
// TODO : fix ugly import ?
import ClickableTag from '../../components/clickable_tag.tsx'
import { internship_list } from '../../data/internships'
import { skill_list } from '../../data/skills'
import type { Internship } from '../../types/internship'
import type { Skill } from '../../types/skill.ts'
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
  // Assign a fallback internship object in case of missnaming a variable
  let displayed_internship: Internship = fallback_internship

  // Search for the correct internship to display in the list of internships
  internship_list.forEach((internship) => {
    if (internship.company === company) {
      displayed_internship = internship
    }
  })

  // Load all skills by itrating over all available skills
  const loaded_skills: Skill[] = []
  skill_list.forEach((skill) => {
    if (displayed_internship.skills.includes(skill.name)) {
      loaded_skills.push(skill)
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
          <h3>{displayed_internship.dates}</h3>
        </div>
      </section>
      <hr className="homepageSectionLines" />
      <section>
        <div className="spacingInLong">
          <p>
            <span className="boldText">Service: </span>
            {displayed_internship.team}
          </p>
          <div>
            <span className="boldText">Learned and/or used skills: </span>
            <div id="skill-list-container">
              {loaded_skills.map((skill) => (
                <div key={skill.name}>
                  <ClickableTag name={skill.name} color={skill.brand_color} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <p>
        <RichText text={displayed_internship.long_description} />
      </p>
    </div>
  )
}

export default InternshipLong
