import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError, getRecipeById } from '../api/recipes'
import type { Recipe } from '../api/types'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

type Status = 'loading' | 'success' | 'error' | 'not-found'

interface RecipeResult {
  key: string
  status: Exclude<Status, 'loading'>
  recipe: Recipe | null
}

export function RecipePage() {
  const { id } = useParams<{ id: string }>()
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState<RecipeResult | null>(null)
  const [checkedByRecipe, setCheckedByRecipe] = useState<Record<number, number[]>>({})

  const requestKey = `${id ?? ''}::${reloadKey}`
  const isCurrent = result?.key === requestKey
  const status: Status = !id ? 'not-found' : isCurrent ? result.status : 'loading'
  const recipe = isCurrent ? result.recipe : null

  useDocumentTitle(recipe?.name ?? 'Рецепт')

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()
    const key = `${id}::${reloadKey}`

    getRecipeById(id, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setResult({ key, status: 'success', recipe: data })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return

        const notFound = error instanceof ApiError && error.status === 404
        setResult({ key, status: notFound ? 'not-found' : 'error', recipe: null })
      })

    return () => controller.abort()
  }, [id, reloadKey])

  function toggleIngredient(recipeId: number, index: number) {
    setCheckedByRecipe((current) => {
      const checked = current[recipeId] ?? []
      const next = checked.includes(index)
        ? checked.filter((item) => item !== index)
        : [...checked, index]

      return { ...current, [recipeId]: next }
    })
  }

  if (status === 'loading') {
    return (
      <section className="recipe-page">
        <Link to="/" className="back-link">
          ← До каталогу
        </Link>
        <LoadingState label="Завантажуємо рецепт…" />
      </section>
    )
  }

  if (status === 'not-found') {
    return (
      <section className="recipe-page">
        <Link to="/" className="back-link">
          ← До каталогу
        </Link>
        <EmptyState
          title="Рецепт не знайдено"
          description="Можливо, посилання застаріле або такого рецепта більше немає в колекції."
          action={
            <Link className="button button--primary" to="/">
              Повернутися до каталогу
            </Link>
          }
        />
      </section>
    )
  }

  if (status === 'error' || !recipe) {
    return (
      <section className="recipe-page">
        <Link to="/" className="back-link">
          ← До каталогу
        </Link>
        <ErrorState onRetry={() => setReloadKey((current) => current + 1)} />
      </section>
    )
  }

  const totalMinutes = recipe.prepTimeMinutes + recipe.cookTimeMinutes
  const checkedIngredients = checkedByRecipe[recipe.id] ?? []
  const checkedCount = checkedIngredients.length

  return (
    <article className="recipe-page">
      <Link to="/" className="back-link">
        ← До каталогу
      </Link>

      <header className="recipe-hero">
        <div className="recipe-hero__media">
          <img src={recipe.image} alt={recipe.name} width="640" height="480" />
        </div>
        <div className="recipe-hero__content">
          <p className="eyebrow">{recipe.cuisine} кухня</p>
          <h1>{recipe.name}</h1>
          <p className="recipe-hero__summary">
            <span className="rating" aria-label={`Рейтинг ${recipe.rating} з 5`}>
              ★ {recipe.rating.toFixed(1)}
            </span>
            <span>{recipe.reviewCount} відгуків</span>
            <span>Складність: {recipe.difficulty}</span>
          </p>

          <ul className="tag-list" aria-label="Теги рецепта">
            {recipe.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <dl className="facts">
            <div>
              <dt>Підготовка</dt>
              <dd>{recipe.prepTimeMinutes} хв</dd>
            </div>
            <div>
              <dt>Приготування</dt>
              <dd>{recipe.cookTimeMinutes} хв</dd>
            </div>
            <div>
              <dt>Разом</dt>
              <dd>{totalMinutes} хв</dd>
            </div>
            <div>
              <dt>Порції</dt>
              <dd>{recipe.servings}</dd>
            </div>
            <div>
              <dt>Калорії</dt>
              <dd>{recipe.caloriesPerServing} / порц.</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="recipe-content">
        <section className="ingredients" aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading">Інгредієнти</h2>
          <p className="muted">
            Позначено {checkedCount} з {recipe.ingredients.length}
          </p>
          <ul className="checklist">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`}>
                <label>
                  <input
                    type="checkbox"
                    checked={checkedIngredients.includes(index)}
                    onChange={() => toggleIngredient(recipe.id, index)}
                  />
                  <span>{ingredient}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="instructions-heading">
          <h2 id="instructions-heading">Приготування</h2>
          <ol className="steps">
            {recipe.instructions.map((step, index) => (
              <li key={`${recipe.id}-step-${index}`}>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
