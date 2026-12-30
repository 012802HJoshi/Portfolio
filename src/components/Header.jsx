import { menu } from '../data/site.js'

// "home" is the address of the home page, for pages other than the home page itself.
export default function Header({ home = '' }) {
  return (
    <header id="home" className="wrap header">
      <a href={home || '#home'} className="logo">
        HARSHIT JOSHI
      </a>
      <nav aria-label="Main" className="menu">
        {menu.map((item) => (
          <a key={item.label} href={home + item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
