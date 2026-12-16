interface LoadingStateProps {
  label?: string
}

export function LoadingState({ label = 'Завантажуємо рецепти…' }: LoadingStateProps) {
  return (
    <div className="loading-state" aria-busy="true">
      <p className="loading-state__label" role="status">
        <span className="spinner" aria-hidden="true" />
        {label}
      </p>
      <div className="recipe-grid recipe-grid--skeleton" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="skeleton-card" key={index}>
            <div className="skeleton-card__media" />
            <div className="skeleton-card__line skeleton-card__line--short" />
            <div className="skeleton-card__line" />
            <div className="skeleton-card__line skeleton-card__line--medium" />
          </div>
        ))}
      </div>
    </div>
  )
}
