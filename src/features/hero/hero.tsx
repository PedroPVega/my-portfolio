// src/features/hero/hero.tsx
import { hero } from '../../data/hero'
import portrait from '../../assets/Image.jpeg'
import { RichText } from '../../components/rich_text'
import ToggleSbButton from './toggle_sidebar'
import './hero.css'

interface toggle_sb_setter {
  toggleSidebar: React.Dispatch<React.SetStateAction<boolean>>
  sidebar_active: boolean
}

function Hero({ toggleSidebar, sidebar_active }: toggle_sb_setter) {
  return (
    <div id="hero">
      <section id="hero-title">
        <div id="title-text">
          <h1 id="hero-pseudo">{hero.name}</h1>
          <h2 id="hero-role">{hero.role}</h2>
        </div>
        <div id="img-container">
          <img id="personal-picture" src={portrait} alt="personal picture"></img>
        </div>
      </section>
      <section id="hero-description">
        <div id="hero-line-container">
          <hr id="hero-line"></hr>
        </div>
        <p id="description-text">
          <RichText text={hero.description}></RichText>
        </p>
        <ToggleSbButton
          toggleSidebar={toggleSidebar}
          sidebar_active={sidebar_active}
        ></ToggleSbButton>
      </section>
    </div>
  )
}

export default Hero
