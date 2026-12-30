import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { hire } from './data/site.js'

// The build saves this page as plain HTML with no JavaScript, so nothing here can depend on effects or clicks.
export default function Hire() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to content
      </a>
      <Header home="/" />
      <main>
        <section className="wrap hire-top">
          <h1>{hire.heading}</h1>
          <p>{hire.lead}</p>
        </section>
        <section id="work" className="wrap hire-list">
          <h2 className="eyebrow">What I Can Do for Your Team</h2>
          {hire.work.map((item) => (
            <div key={item.title} className="hire-row">
              <h3>{item.title}</h3>
              <div>
                <p>{item.text}</p>
                <p className="hire-projects">
                  {item.projects.length > 1 ? 'Projects: ' : 'Project: '}
                  {item.projects.join(', ')}
                </p>
              </div>
            </div>
          ))}
          <a className="hire-more" href="/#work">
            [ See All Projects ]
          </a>
        </section>
        <section className="wrap hire-list">
          <h2 className="eyebrow">Before You Write to Me</h2>
          {hire.questions.map((item) => (
            <div key={item.question} className="hire-row">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>
        <Contact />
      </main>
      <Footer home="/" />
    </>
  )
}
