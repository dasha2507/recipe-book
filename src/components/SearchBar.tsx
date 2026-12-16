interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onClear: () => void
}

export function SearchBar({ value, onChange, onSubmit, onClear }: SearchBarProps) {
  return (
    <form
      className="search-bar"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <label className="search-bar__label" htmlFor="recipe-search">
        Пошук за назвою, кухнею або тегом
      </label>
      <div className="search-bar__row">
        <span className="search-bar__icon" aria-hidden="true">
          🔎
        </span>
        <input
          id="recipe-search"
          className="search-bar__input"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Наприклад: pasta, chicken, dessert"
          autoComplete="off"
        />
        {value && (
          <button type="button" className="button button--ghost" onClick={onClear}>
            Очистити
          </button>
        )}
        <button type="submit" className="button button--primary">
          Знайти
        </button>
      </div>
    </form>
  )
}
