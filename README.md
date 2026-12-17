# Смачна книга — каталог рецептів на React

Навчальний застосунок з дисципліни «Розробка вебзастосунків на React».
Каталог рецептів із публічного [DummyJSON Recipes API](https://dummyjson.com/docs/recipes): пошук,
сторінка рецепта з інгредієнтами та покроковою інструкцією, стани завантаження, помилки й
порожнього результату.

**Заявлений рівень:** D (виконано вимоги рівнів E і D).

- **Репозиторій:** https://github.com/dasha2507/recipe-book
- **Vercel:** _додати адресу після деплою (див. розділ «Деплой на Vercel»)_

## Що робить застосунок

- Показує колекцію з 50 рецептів із DummyJSON: зображення, кухню, час приготування, кількість
  порцій, рейтинг.
- Шукає рецепти через API (`/recipes/search?q=…`) за назвою, кухнею або тегом. Пошук — керована
  форма, запит зберігається в URL (`/?q=pasta`), тож посиланням можна поділитися.
- Відкриває сторінку рецепта (`/recipes/:id`): факти про страву, теги, чекліст інгредієнтів
  (можна відзначати) і пронумеровані кроки приготування.
- Має окрему сторінку «Про застосунок» і сторінку 404 для невідомих адрес.
- Останній успішний пошуковий запит зберігається в `localStorage` і відновлюється під час
  наступного відкриття каталогу.

## Маршрути

| Маршрут        | Сторінка       | Примітка                                             |
| -------------- | -------------- | ---------------------------------------------------- |
| `/`            | `CatalogPage`  | список рецептів, пошук через `?q=`                   |
| `/recipes/:id` | `RecipePage`   | динамічний параметр `:id`, завантаження запису з API |
| `/about`       | `AboutPage`    | опис застосунку й технологій                         |
| `*`            | `NotFoundPage` | сторінка 404                                         |

## Рівні E і D: що зроблено

### Рівень E

- [x] Застосунок на Vite + React 19 + TypeScript у власному репозиторії `dasha2507/recipe-book`.
- [x] Власні компоненти, дані яких передаються через пропси (`RecipeGrid` → `RecipeCard`,
      `SearchBar`, `ErrorState`, `EmptyState`, `LoadingState`).
- [x] `useState` і `useEffect` з корисною роботою: зміна `document.title` на кожній сторінці,
      синхронізація пошуку з `localStorage`, завантаження даних і прокрутка догори під час
      навігації.
- [x] Обробники подій, список із стабільними ключами (`key={recipe.id}`) і керована форма пошуку.
- [x] `npm run lint` (ESLint) і `npm run format:check` (Prettier) проходять без помилок.
- [x] `vercel.json` для SPA-rewrite на Vercel.
- [x] README з описом, запуском, деревом компонентів у Mermaid і коротким записом про використання AI.

### Рівень D

- [x] React Router: маршрути `/`, `/recipes/:id`, `/about` і `*` (404).
- [x] `vercel.json` із rewrite `/(.*)` → `/index.html`, щоб прямі посилання на внутрішні
      сторінки працювали після оновлення.
- [x] Публічний REST API DummyJSON без секретних ключів у коді.
- [x] Список рецептів і сторінка деталей, яка завантажує запис за `id` із параметра маршруту.
- [x] Запити винесено в окремий модуль [`src/api/recipes.ts`](src/api/recipes.ts)
      (`getRecipes`, `searchRecipes`, `getRecipeById`, клас `ApiError`); у компонентах немає
      викликів `fetch`.
- [x] Стани завантаження (скелетони), помилки з кнопкою «Спробувати ще раз» і порожнього
      результату (для пошуку без збігів та для неіснуючого рецепта).
- [x] Скасування запитів через `AbortController` у `useEffect`: під час швидкої навігації
      застарілі відповіді не потрапляють у стан.
- [x] Публічна змінна оточення `VITE_API_BASE_URL` (див. `.env.example`).

Рівні C, B, A поки не реалізовані — їх планується додавати наступними комітами.

## Технології

- React 19, React Router, TypeScript (`strict: true`)
- Vite
- ESLint + typescript-eslint, Prettier
- DummyJSON Recipes API

## Запуск локально

Потрібні Node.js 20.19+ або 22.12+ і npm.

```bash
npm install
npm run dev
```

Застосунок відкриється на `http://localhost:5173`.

### Скрипти

| Команда                | Що робить                                  |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | запускає dev-сервер Vite                   |
| `npm run build`        | перевіряє типи (`tsc -b`) і збирає `dist/` |
| `npm run preview`      | локально показує production-збірку         |
| `npm run lint`         | перевіряє код ESLint                       |
| `npm run format`       | форматує файли Prettier                    |
| `npm run format:check` | перевіряє форматування без змін            |

### Змінні оточення

| Змінна              | За замовчуванням        | Призначення            |
| ------------------- | ----------------------- | ---------------------- |
| `VITE_API_BASE_URL` | `https://dummyjson.com` | базова адреса REST API |

Приклад лежить у `.env.example`. Змінні з префіксом `VITE_` потрапляють у клієнтський бандл,
тому секретних ключів там бути не повинно.

## Деплой на Vercel

1. Імпортувати репозиторій `dasha2507/recipe-book` у Vercel (Framework Preset: Vite).
2. Build Command: `npm run build`, Output Directory: `dist`.
3. За потреби додати змінну оточення `VITE_API_BASE_URL=https://dummyjson.com`.
4. `vercel.json` уже містить rewrite, потрібний для клієнтської маршрутизації:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Структура проєкту

```text
.
├── public/favicon.svg
├── src
│   ├── api
│   │   ├── recipes.ts        # модуль запитів до DummyJSON
│   │   └── types.ts          # типи Recipe, RecipesResponse
│   ├── components
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   ├── LoadingState.tsx
│   │   ├── RecipeCard.tsx
│   │   ├── RecipeGrid.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── SearchBar.tsx
│   ├── hooks
│   │   └── useDocumentTitle.ts
│   ├── pages
│   │   ├── AboutPage.tsx
│   │   ├── CatalogPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── RecipePage.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── eslint.config.js
├── .prettierrc.json
├── vercel.json
└── README.md
```

## Дерево компонентів

```mermaid
flowchart TD
  App --> Layout
  Layout --> Header
  Layout --> CatalogPage
  Layout --> RecipePage
  Layout --> AboutPage
  Layout --> NotFoundPage

  CatalogPage --> SearchBar
  CatalogPage --> LoadingState
  CatalogPage --> ErrorState
  CatalogPage --> EmptyState
  CatalogPage --> RecipeGrid
  RecipeGrid --> RecipeCard["RecipeCard × N"]

  RecipePage --> LoadingState
  RecipePage --> ErrorState
  RecipePage --> EmptyState

  CatalogPage -. "getRecipes / searchRecipes" .-> API["api/recipes.ts"]
  RecipePage -. "getRecipeById" .-> API
```

## Використання AI

Під час роботи я використовувала AI-асистент **OpenCode** як допоміжний інструмент для окремих
технічних дій: підказок щодо синтаксису React і TypeScript, виправлення помилок, допомоги зі
структурою проєкту та редагування тексту README. Основний код застосунку я писала самостійно;
AI допомагав з окремими задачами, але не виконував основну роботу.
