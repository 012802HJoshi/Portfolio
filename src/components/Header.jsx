import { menu } from '../data/site.js'

export default function Header() {
  return (
    <header id="home" className="wrap header">
      <a href="#home" className="logo">
        HARSHIT JOSHI
      </a>
      <nav aria-label="Main" className="menu">
        {menu.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
