import { Link } from 'react-router-dom'
import type { Recipe } from '../api/types'

interface RecipeCardProps {
  recipe: Recipe
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const totalMinutes = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <article className="recipe-card">
      <Link to={`/recipes/${recipe.id}`} className="recipe-card__link">
        <div className="recipe-card__media">
          <img src={recipe.image} alt="" loading="lazy" width="360" height="270" />
          <span className="recipe-card__cuisine">{recipe.cuisine}</span>
        </div>
        <div className="recipe-card__body">
          <h3 className="recipe-card__title">{recipe.name}</h3>
          <p className="recipe-card__meta">
            <span>⏱ {totalMinutes} хв</span>
            <span>🍽 {recipe.servings} порц.</span>
          </p>
          <p className="recipe-card__footer">
            <span className="rating" aria-label={`Рейтинг ${recipe.rating} з 5`}>
              ★ {recipe.rating.toFixed(1)}
            </span>
            <span className="recipe-card__reviews">{recipe.reviewCount} відгуків</span>
          </p>
        </div>
      </Link>
    </article>
  )
}
