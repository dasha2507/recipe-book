import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { ScrollToTop } from './ScrollToTop'

export function Layout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Перейти до вмісту
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" className="container main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>Навчальний проєкт · Рівень D · Дані: DummyJSON Recipes API</p>
        </div>
      </footer>
    </div>
  )
}
