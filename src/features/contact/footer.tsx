import { GitHubIcon } from '../../components/github_icon'
import { LinkedinIcon } from '../../components/linkedin_icon'
import './footer.css'

function Footer() {
  const handleOpenLink = (url: string) => {
    // Opens in a new tab
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <footer>
      <div id="footer-container">
        <div
          id="github-container"
          className="clickableIcon"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            handleOpenLink('https://github.com/PedroPVega')
          }}
        >
          <GitHubIcon></GitHubIcon>
          <span className="contact-text">My Github</span>
        </div>
        <div
          id="linkedin-container"
          className="clickableIcon"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            handleOpenLink('http://www.linkedin.com/in/pedro-pablo-vega-fern%C3%A1ndez-543330336')
          }}
        >
          <LinkedinIcon></LinkedinIcon>
          <span className="contact-text">My linkedin</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
