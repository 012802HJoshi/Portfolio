import { email, footerLinks, phone, profiles, whatsapp } from '../data/site.js'

const year = new Date().getFullYear()

export default function Footer({ thumbRef, home = '' }) {
  return (
    <footer id="footer" className="footer">
      <svg className="footer-lines" aria-hidden="true" viewBox="0 0 1440 640" preserveAspectRatio="none">
        <path d="M478 0V640M962 0V640M0 320H1440" />
        <path d="M370 0Q478 160 478 320Q478 480 370 640M1070 0Q962 160 962 320Q962 480 1070 640" />
      </svg>
      <span className="footer-dot" aria-hidden="true" />
      <span className="footer-dot" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div className="footer-top">
          <div className="footer-navs">
            {footerLinks.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p>{group.title}</p>
                {group.links.map((link) => (
                  <a key={link.label} href={link.href.startsWith('#') ? home + link.href : link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
          <div className="footer-email">
            <p>Email Me</p>
            <a className="email" href={`mailto:${email}`}>
              {email}
            </a>
            <a className="phone" href={phone.href}>
              {phone.label}
            </a>
            <a className="whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Message me on WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-middle">
          <p>
            Open to full-time
            <br />
            and remote work
          </p>
          <p className="place">Dehradun, Uttarakhand, India</p>
          <nav aria-label="Profiles">
            {profiles.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <div>
            <p className="footer-name">HARSHIT JOSHI</p>
            {/* The year is written when the site is built, so it may differ from today's. */}
            <p className="copyright" suppressHydrationWarning>© {year} Harshit Joshi. All rights reserved.</p>
          </div>
          {thumbRef && <canvas ref={thumbRef} className="thumb" aria-hidden="true" />}
        </div>
      </div>
    </footer>
  )
}
