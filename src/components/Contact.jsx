import { email, linkedIn, resume, whatsapp } from '../data/site.js'

export default function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <p className="eyebrow">Contact</p>
      <h2>Hiring a Software Developer? I Am Open to Full-Time and Remote Roles, and I Would Be Glad to Talk.</h2>
      <div className="contact-links">
        <a href={`mailto:${email}`}>[ Email Me ]</a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
          [ WhatsApp ]
        </a>
        <a href={linkedIn} target="_blank" rel="noopener noreferrer">
          [ LinkedIn ]
        </a>
        <a href={resume.href} {...(resume.external ? { download: 'Harshit-Joshi-Resume.pdf' } : { title: resume.label })}>
          [ Download Resume ]
        </a>
      </div>
    </section>
  )
}
