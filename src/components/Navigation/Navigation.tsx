import { useEffect, useId, useRef, useState } from 'react'
import './Navigation.css'

export interface NavigationLink {
  label: string
  href: string
}

export interface NavigationProps {
  brand: string
  links: readonly NavigationLink[]
  brandHref?: string
}

function Navigation({
  brand,
  links,
  brandHref = '#home',
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navigationId = `primary-navigation-${useId()}`

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="navigation">
      <div className="container navigation__inner">
        <a
          className="navigation__brand"
          href={brandHref}
          onClick={closeMenu}
        >
          {brand}
        </a>

        <button
          ref={menuButtonRef}
          className="navigation__toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls={navigationId}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="navigation__menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          className={`navigation__links${isMenuOpen ? ' navigation__links--open' : ''}`}
          id={navigationId}
          aria-label="Primary navigation"
        >
          <ul className="navigation__list">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a className="navigation__link" href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navigation
