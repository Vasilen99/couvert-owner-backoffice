/**
 * Base API client configuration
 * All API calls should use this base URL
 */

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
export const RESTAURANT_ID = process.env.NEXT_PUBLIC_RESTAURANT_ID || 'rst_1'

/**
 * Base fetch wrapper with error handling
 */
export async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_URL}${endpoint}`
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to fetch ${endpoint}`)
    }

    return response.json()
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}
