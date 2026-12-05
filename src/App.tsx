import './App.css'
import Button from './components/Button'
import Card from './components/Card'
import Navigation, {
  type NavigationLink,
} from './components/Navigation/Navigation'
import SectionHeading from './components/SectionHeading'
import Tag from './components/Tag'

const navigationLinks: NavigationLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const twoColumnCards = [
  {
    title: 'Balanced content',
    description:
      'A two-column grid gives related content room to breathe on wider screens.',
    label: 'grid--2',
  },
  {
    title: 'Responsive by default',
    description:
      'The same grid stacks into a single column on narrow mobile screens.',
    label: 'Mobile-first',
  },
]

const threeColumnCards = [
  {
    title: 'Projects',
    description: 'A flexible card layout for future project summaries.',
    icon: '01',
  },
  {
    title: 'Skills',
    description: 'A consistent grid can also organize skill groups.',
    icon: '02',
  },
  {
    title: 'Shared spacing',
    description: 'Cards use the existing surface, border, and spacing tokens.',
    icon: '03',
  },
]

function LayoutPreview() {
  return (
    <main className="preview-page__content" aria-label="Layout preview">
      <header className="section preview-intro" id="home">
        <div className="container preview-intro__content">
          <p className="preview-eyebrow">Temporary development preview</p>
          <SectionHeading
            title="Layout Preview"
            description="Testing responsive layout utilities"
            level={1}
          />
          <p className="preview-description">
            A dark interface foundation with restrained teal accents, fluid
            spacing, and mobile-first CSS Grid.
          </p>
        </div>
      </header>

      <section
        className="section section--compact"
        aria-labelledby="buttons-title"
      >
        <div className="container">
          <SectionHeading
            id="buttons-title"
            title="Button variants"
            description="Buttons inherit the shared theme tokens and keyboard focus style."
            className="preview-section-heading"
          />
          <div className="preview-button-row" aria-labelledby="buttons-title">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="container-title">
        <div className="container">
          <SectionHeading
            id="container-title"
            title="Container"
            description="The centered content area grows fluidly, then stops at its maximum width."
            className="preview-section-heading"
          />
        </div>
        <div className="preview-width-boundary">
          <div className="container">
            <div className="preview-container-outline">
              <Tag>Maximum width: 1120px</Tag>
              <p>
                This outlined area uses the shared <code>.container</code>{' '}
                utility and responsive horizontal gutters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="two-column-title">
        <div className="container">
          <SectionHeading
            id="two-column-title"
            title="Two-column grid"
            className="preview-section-heading"
          />
          <div className="grid grid--2">
            {twoColumnCards.map((card) => (
              <Card className="preview-card" key={card.title}>
                <div className="preview-card__topline">
                  <Tag>{card.label}</Tag>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="three-column-title">
        <div className="container">
          <SectionHeading
            id="three-column-title"
            title="Three-column grid"
            description="Cards and tags reuse the same spacing, borders, and radii."
            className="preview-section-heading"
          />
          <div className="grid grid--3">
            {threeColumnCards.map((card) => (
              <Card className="preview-card" key={card.title}>
                <span className="preview-card__icon" aria-hidden="true">
                  {card.icon}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--compact" aria-labelledby="tags-title">
        <div className="container">
          <SectionHeading
            id="tags-title"
            title="Technology tags"
            description="Compact tags share the existing teal and neutral palette."
            className="preview-section-heading"
          />
          <ul className="preview-tag-row" aria-label="Technology tag examples">
            <li>
              <Tag>React</Tag>
            </li>
            <li>
              <Tag>Vue</Tag>
            </li>
            <li>
              <Tag>TypeScript</Tag>
            </li>
            <li>
              <Tag>Java</Tag>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="section section--compact"
        aria-labelledby="responsive-title"
      >
        <div className="container">
          <SectionHeading
            id="responsive-title"
            title="Responsive behavior"
            className="preview-section-heading"
          />
          <p className="preview-responsive-note">
            On mobile, both grids stack into one column. At tablet widths they
            use two columns; on desktop, the three-column grid expands to three
            columns. The container remains centered and capped at 1120px.
          </p>
        </div>
      </section>
    </main>
  )
}

function App() {
  if (!import.meta.env.DEV) {
    return (
      <main className="app-shell" aria-label="Vadim Zubchenko portfolio"></main>
    )
  }

  return (
    <>
      <Navigation brand="Vadim Zubchenko" links={navigationLinks} />
      <LayoutPreview />
    </>
  )
}

export default App
