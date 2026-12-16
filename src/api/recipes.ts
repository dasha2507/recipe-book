import type { Recipe, RecipesResponse } from './types'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'https://dummyjson.com').replace(
  /\/+$/,
  '',
)

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    signal,
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new ApiError(`API request failed with status ${response.status}`, response.status)
  }

  return (await response.json()) as T
}

export function getRecipes(signal?: AbortSignal): Promise<RecipesResponse> {
  return request<RecipesResponse>('/recipes?limit=0', signal)
}

export function searchRecipes(query: string, signal?: AbortSignal): Promise<RecipesResponse> {
  return request<RecipesResponse>(`/recipes/search?q=${encodeURIComponent(query)}&limit=0`, signal)
}

export function getRecipeById(id: string, signal?: AbortSignal): Promise<Recipe> {
  return request<Recipe>(`/recipes/${encodeURIComponent(id)}`, signal)
}
