interface ErrorStateProps {
  title?: string
  message?: string
  onRetry: () => void
}

export function ErrorState({
  title = 'Не вдалося завантажити дані',
  message = 'Перевірте підключення до інтернету та спробуйте ще раз.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="state-card state-card--error" role="alert">
      <span className="state-card__icon" aria-hidden="true">
        ⚠️
      </span>
      <h2>{title}</h2>
      <p>{message}</p>
      <button type="button" className="button button--primary" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  )
}
