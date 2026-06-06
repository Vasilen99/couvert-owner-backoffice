import { z } from 'zod'
import { fetchAPI } from './client'
import { RestaurantSchema } from '@/entities/restaurant/schemas/restaurant.schema'

/**
 * Fetch a single restaurant by ID
 */
export async function getRestaurantById(restaurantId: string) {
  const data = await fetchAPI<unknown>(`/restaurants/${restaurantId}`)
  return RestaurantSchema.parse(data)
}

/**
 * Fetch all restaurants
 */
export async function getAllRestaurants() {
  const data = await fetchAPI<unknown>('/restaurants')
  return z.array(RestaurantSchema).parse(data)
}
