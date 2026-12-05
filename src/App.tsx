import './App.css'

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

function App() {
  if (!import.meta.env.DEV) {
    return (
      <main className="app-shell" aria-label="Vadim Zubchenko portfolio"></main>
    )
  }

  return (
    <main className="preview-page" aria-label="Layout preview">
      <header className="section preview-intro">
        <div className="container preview-intro__content">
          <p className="preview-eyebrow">Temporary development preview</p>
          <h1>Layout Preview</h1>
          <p className="preview-subtitle">
            Testing responsive layout utilities
          </p>
          <p className="preview-description">
            A dark interface foundation with restrained teal accents, fluid
            spacing, and mobile-first CSS Grid.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="container-title">
        <div className="container">
          <div className="preview-section-heading">
            <h2 id="container-title">Container</h2>
            <p>
              The centered content area grows fluidly, then stops at its
              maximum width.
            </p>
          </div>
        </div>
        <div className="preview-width-boundary">
          <div className="container">
            <div className="preview-container-outline">
              <span className="preview-card__label">Maximum width: 1120px</span>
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
          <div className="preview-section-heading">
            <h2 id="two-column-title">Two-column grid</h2>
            <p>
              The <code>.grid .grid--2</code> utilities create two columns from
              tablet widths upward.
            </p>
          </div>
          <div className="grid grid--2">
            {twoColumnCards.map((card) => (
              <article className="preview-card" key={card.title}>
                <div className="preview-card__topline">
                  <span className="preview-card__label">{card.label}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="three-column-title">
        <div className="container">
          <div className="preview-section-heading">
            <h2 id="three-column-title">Three-column grid</h2>
            <p>
              The <code>.grid .grid--3</code> utilities adapt across the
              available screen widths.
            </p>
          </div>
          <div className="grid grid--3">
            {threeColumnCards.map((card) => (
              <article className="preview-card" key={card.title}>
                <span className="preview-card__icon" aria-hidden="true">
                  {card.icon}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section--compact"
        aria-labelledby="responsive-title"
      >
        <div className="container">
          <div className="preview-section-heading">
            <h2 id="responsive-title">Responsive behavior</h2>
          </div>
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

export default App
