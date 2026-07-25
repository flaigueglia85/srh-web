import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Spin Rush Heroes home">
        <img src="/rushi-mark.svg" alt="" />
        <span>SPIN RUSH <strong>HEROES</strong></span>
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/download">Download</NavLink>
        <NavLink to="/privacy">Privacy</NavLink>
      </nav>
    </header>
  )
}
