import './App.css'
import Navigation, {
  type NavigationLink,
} from './components/Navigation/Navigation'
import Home from './pages/Home'

const navigationLinks: NavigationLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  return (
    <div className="app-shell">
      <Navigation brand="Vadim Zubchenko" links={navigationLinks} />
      <Home />
    </div>
  )
}

export default App
