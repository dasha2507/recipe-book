import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ApiError, getRecipes, searchRecipes } from '../api/recipes'
import type { Recipe } from '../api/types'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { RecipeGrid } from '../components/RecipeGrid'
import { SearchBar } from '../components/SearchBar'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

type Status = 'loading' | 'success' | 'error'

interface CatalogResult {
  key: string
  status: Exclude<Status, 'loading'>
  recipes: Recipe[]
  errorMessage: string
}

const LAST_SEARCH_KEY = 'recipe-book:last-search'

function pluralizeRecipes(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) return 'рецепт'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'рецепти'
  return 'рецептів'
}

function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    return `Сервер повернув помилку ${error.status}. Спробуйте ще раз.`
  }
  return 'Не вдалося з’єднатися з сервером. Перевірте підключення до інтернету.'
}

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() ?? ''

  const [inputState, setInputState] = useState({ query, value: query })
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState<CatalogResult | null>(null)
  const restoredSearch = useRef(false)

  // Поле синхронізується з URL без ефекту: після навігації показуємо значення з адреси.
  const inputValue = inputState.query === query ? inputState.value : query

  const requestKey = `${query}::${reloadKey}`
  const isCurrent = result?.key === requestKey
  const status: Status = isCurrent ? result.status : 'loading'
  const recipes = isCurrent ? result.recipes : []
  const errorMessage = isCurrent ? result.errorMessage : ''

  useDocumentTitle(query ? `Пошук: ${query}` : 'Каталог рецептів')

  // Відновлюємо останній пошук із localStorage під час першого відкриття.
  useEffect(() => {
    if (restoredSearch.current) return
    restoredSearch.current = true

    if (!query) {
      const savedQuery = localStorage.getItem(LAST_SEARCH_KEY)
      if (savedQuery) setSearchParams({ q: savedQuery }, { replace: true })
    }
  }, [query, setSearchParams])

  // Запит із скасуванням: під час швидкої навігації застарілі дані не потрапляють у стан.
  useEffect(() => {
    const controller = new AbortController()
    const key = `${query}::${reloadKey}`

    const request = query ? searchRecipes(query, controller.signal) : getRecipes(controller.signal)

    request
      .then((data) => {
        if (controller.signal.aborted) return
        setResult({ key, status: 'success', recipes: data.recipes, errorMessage: '' })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setResult({
          key,
          status: 'error',
          recipes: [],
          errorMessage: describeError(error),
        })
      })

    return () => controller.abort()
  }, [query, reloadKey])

  // Синхронізуємо успішний пошук із localStorage.
  useEffect(() => {
    if (status !== 'success') return

    if (query && recipes.length > 0) {
      localStorage.setItem(LAST_SEARCH_KEY, query)
    } else if (!query) {
      localStorage.removeItem(LAST_SEARCH_KEY)
    }
  }, [query, recipes.length, status])

  function applySearch() {
    const nextQuery = inputValue.trim()
    setSearchParams(nextQuery ? { q: nextQuery } : {})
  }

  function updateInput(value: string) {
    setInputState({ query, value })
  }

  function clearSearch() {
    setInputState({ query: '', value: '' })
    setSearchParams({})
  }

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Кулінарна колекція</p>
        <h1>Що приготуємо сьогодні?</h1>
        <p className="hero__lead">
          Каталог перевірених рецептів із DummyJSON: шукайте за назвою, кухнею або тегом і
          відкривайте покрокові інструкції.
        </p>
        <SearchBar
          value={inputValue}
          onChange={updateInput}
          onSubmit={applySearch}
          onClear={clearSearch}
        />
      </section>

      <section className="results" aria-labelledby="results-heading">
        <div className="results__head">
          <h2 id="results-heading">{query ? `Результати для «${query}»` : 'Усі рецепти'}</h2>
          {status === 'success' && (
            <p className="results__count" aria-live="polite">
              {recipes.length} {pluralizeRecipes(recipes.length)}
            </p>
          )}
        </div>

        {status === 'loading' && <LoadingState />}

        {status === 'error' && (
          <ErrorState
            message={errorMessage}
            onRetry={() => setReloadKey((current) => current + 1)}
          />
        )}

        {status === 'success' && recipes.length === 0 && (
          <EmptyState
            title="Нічого не знайдено"
            description={`За запитом «${query}» рецептів немає. Спробуйте інше слово або перегляньте всю колекцію.`}
            action={
              <button type="button" className="button button--primary" onClick={clearSearch}>
                Показати всі рецепти
              </button>
            }
          />
        )}

        {status === 'success' && recipes.length > 0 && <RecipeGrid recipes={recipes} />}
      </section>
    </>
  )
}
