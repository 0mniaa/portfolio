import { contact } from '../data/contact'

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="shell">
        <h2>Have an AI idea? Let’s talk.</h2>
        <div className="links-row">
          <a className="go main" href={`mailto:${contact.email}`}>Email me</a>
          <a className="go" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="go" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <div className="foot-base">
          <p>Omnia Mahmoud, AI Engineer. Open to roles and projects.</p>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
