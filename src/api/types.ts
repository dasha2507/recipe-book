export interface Recipe {
  id: number
  name: string
  image: string
  cuisine: string
  difficulty: string
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  caloriesPerServing: number
  rating: number
  reviewCount: number
  tags: string[]
  mealType: string[]
  ingredients: string[]
  instructions: string[]
}

export interface RecipesResponse {
  recipes: Recipe[]
  total: number
  skip: number
  limit: number
}
