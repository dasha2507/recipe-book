import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Сторінку не знайдено')

  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1>Такої сторінки немає</h1>
      <p className="lead">
        Можливо, адресу набрано з помилкою або сторінку переміщено. Повернімося до колекції
        рецептів.
      </p>
      <Link className="button button--primary" to="/">
        На головну
      </Link>
    </section>
  )
}
