import '../components/Button.css'
import SectionHeading from '../components/SectionHeading'
import Tag from '../components/Tag'
import './Home.css'

const technologyHighlights = [
  'React',
  'Vue',
  'TypeScript',
  'Java',
  'Spring Boot',
]

// Keep these destinations available until their full portfolio sections are added.
const futureSections = [
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'skills', title: 'Skills' },
  { id: 'contact', title: 'Contact' },
]

function Home() {
  return (
    <main>
      <section className="home-hero section" id="home">
        <div className="container home-hero__layout">
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">Vadim Zubchenko</p>
            <SectionHeading
              className="home-hero__heading"
              level={1}
              title={
                <>
                  Frontend Developer
                  <span className="home-hero__headline-accent">
                    building for the modern web.
                  </span>
                </>
              }
            />
            <p className="home-hero__summary">
              I build modern, responsive web applications and user interfaces
              with React, Vue, and TypeScript, backed by additional experience
              with Java and Spring Boot.
            </p>
            {/* These navigate to page sections, so keep them as links rather than buttons. */}
            <div className="home-hero__actions">
              <a className="button button--primary" href="#projects">
                View projects
              </a>
              <a className="button button--outline" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <aside className="home-hero__stack" aria-label="Technology highlights">
            <p className="home-hero__stack-label">Frontend</p>
            {/* The first three entries are frontend technologies; the remainder is additional experience. */}
            <ul className="home-hero__tags">
              {technologyHighlights.slice(0, 3).map((technology) => (
                <li key={technology}>
                  <Tag>{technology}</Tag>
                </li>
              ))}
            </ul>
            <div className="home-hero__stack-divider" />
            <p className="home-hero__stack-label">Additional experience</p>
            <ul className="home-hero__tags">
              {technologyHighlights.slice(3).map((technology) => (
                <li key={technology}>
                  <Tag>{technology}</Tag>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {futureSections.map(({ id, title }) => (
        <section
          className="home-placeholder section--compact"
          id={id}
          key={id}
          aria-labelledby={`${id}-heading`}
        >
          <div className="container">
            <SectionHeading
              id={`${id}-heading`}
              title={title}
              description="More information will be added in a later phase."
            />
          </div>
        </section>
      ))}
    </main>
  )
}

export default Home
