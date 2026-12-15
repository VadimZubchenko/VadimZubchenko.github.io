import { useEffect, useId, useRef, useState } from 'react'
import './Navigation.css'

// Defines the structure of a single navigation link.
export interface NavigationLink {
  label: string // Text displayed to the user.
  href: string // URL or anchor the link points to.
}

// Defines the props accepted by the Navigation component.
export interface NavigationProps {
  brand: string // Website name or logo text.
  links: readonly NavigationLink[] // Array of navigation links. readonly prevents modification.
  brandHref?: string // Optional URL for the brand link.
}

// Renders the responsive navigation bar using props passed from the parent component App.txs
function Navigation({
  brand,
  links,
  brandHref = '#home', // Default value used when brandHref is not provided.
}: NavigationProps) {
  // Stores the mobile menu state: open (true) or closed (false).
  // The menu is closed by default.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Creates a reference to the menu button DOM element.
  // Used to restore keyboard focus after pressing Escape.
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Generates a unique ID for the navigation element.
  // This ID connects the menu button to the navigation element via aria-controls.
  const navigationId = `primary-navigation-${useId()}`

  // Watches the menu state and manages the keyboard event listener.
  useEffect(() => {
    // No keyboard listener is needed when the menu is closed.
    if (!isMenuOpen) {
      return
    }

    // Handles keyboard events.
    const handleKeyDown = (event: KeyboardEvent) => {
      // Pressing Escape closes the menu.
      if (event.key === 'Escape') {
        setIsMenuOpen(false)

        // Returns keyboard focus to the menu button.
        // ?. checks whether the button element exists before calling focus().
        menuButtonRef.current?.focus()
      }
    }

    // Registers a keyboard event listener on the entire document.
    document.addEventListener('keydown', handleKeyDown)

    // Cleanup: removes the event listener when the menu closes
    // or before the effect runs again.
    return () => document.removeEventListener('keydown', handleKeyDown)

    // Re-runs the effect whenever the isMenuOpen state changes.
  }, [isMenuOpen])

  // Closes the mobile menu. Used when clicking a navigation link.
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="navigation">
      <div className="container navigation__inner">
        {/* Website name or logo. Closes the mobile menu when clicked. */}
        <a className="navigation__brand" href={brandHref} onClick={closeMenu}>
          {brand}
        </a>

        {/* Button used to open and close the mobile navigation menu. */}
        <button
          ref={menuButtonRef} // Stores a reference to the button for focus management.
          className="navigation__toggle"
          type="button"
          // Updates the accessible button label based on the menu state.
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          // Tells assistive technologies whether the menu is expanded.
          aria-expanded={isMenuOpen}
          // Identifies the navigation element controlled by this button.
          aria-controls={navigationId}
          // Toggles the menu state: opens a closed menu and closes an open menu.
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {/* Hamburger icon consisting of three lines.
              CSS can transform these lines into a close (X) icon. */}
          <span className="navigation__menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        {/* Main navigation section. */}
        <nav
          // Adds the navigation__links--open modifier class when the menu is open.
          // CSS uses this class to display the mobile navigation menu.
          className={`navigation__links${isMenuOpen ? ' navigation__links--open' : ''}`}
          id={navigationId}
          aria-label="Primary navigation"
        >
          <ul className="navigation__list">
            {/* Creates a list item for each link in the links array. */}
            {links.map(({ href, label }) => (
              // The key helps React identify list items when updating the UI.
              <li key={href}>
                <a
                  className="navigation__link"
                  href={href}
                  // Closes the mobile menu after clicking a navigation link.
                  onClick={closeMenu}
                >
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
