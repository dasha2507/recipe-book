import { NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" aria-label="Смачна книга — на головну">
          <span className="brand-mark" aria-hidden="true">
            🥘
          </span>
          <span>Смачна книга</span>
        </NavLink>

        <nav aria-label="Головна навігація">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>
                Рецепти
              </NavLink>
            </li>
            <li>
              <NavLink to="/about">Про застосунок</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
