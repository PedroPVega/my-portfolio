// src/features/hero/hero.tsx
import { hero } from '../../data/hero'
import portrait from '../../assets/Image.jpeg'
import { RichText } from '../../components/rich_text'
import './hero.css'

function Hero() {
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
        <p>
          <RichText text={hero.description}></RichText>
        </p>
      </section>
    </div>
  )
}

export default Hero
