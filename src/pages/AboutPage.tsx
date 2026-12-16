import { useDocumentTitle } from '../hooks/useDocumentTitle'

const LEVEL_D_ITEMS = [
  'React Router із маршрутами «/», «/recipes/:id», «/about» і сторінкою 404.',
  'Список рецептів і сторінка деталей, яка завантажує запис за id із параметра маршруту.',
  'Окремий модуль API на fetch — жодних запитів усередині компонентів.',
  'Стани завантаження, помилки з кнопкою повтору та порожнього результату.',
  'Скасування запитів через AbortController у useEffect під час швидкої навігації.',
  'Публічна змінна оточення VITE_API_BASE_URL без секретних ключів у бандлі.',
  'vercel.json із rewrite, щоб прямі посилання на внутрішні сторінки не давали 404.',
]

export function AboutPage() {
  useDocumentTitle('Про застосунок')

  return (
    <div className="prose">
      <p className="eyebrow">Про застосунок</p>
      <h1>Смачна книга</h1>
      <p className="lead">
        Навчальний застосунок на React і Vite: каталог рецептів, пошук і сторінка з покроковою
        інструкцією. Дані надходять із публічного DummyJSON Recipes API без ключів доступу.
      </p>

      <h2>Що вже працює</h2>
      <ul className="check-list">
        {LEVEL_D_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Технології</h2>
      <ul>
        <li>React 19 і TypeScript</li>
        <li>Vite та React Router</li>
        <li>ESLint і Prettier</li>
        <li>DummyJSON Recipes API</li>
      </ul>

      <h2>Джерело даних</h2>
      <p>
        API: <a href="https://dummyjson.com/docs/recipes">dummyjson.com/docs/recipes</a>. Адреса
        базового URL винесена у змінну <code>VITE_API_BASE_URL</code>; її значення за замовчуванням
        — <code>https://dummyjson.com</code>.
      </p>
    </div>
  )
}
