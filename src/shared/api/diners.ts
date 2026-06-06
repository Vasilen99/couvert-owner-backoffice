import { z } from 'zod'
import { fetchAPI } from './client'
import { DinerSchema } from '@/entities/diner/schemas/diner.schema'

/**
 * Fetch a single diner by ID
 */
export async function getDinerById(dinerId: string) {
  const data = await fetchAPI<unknown>(`/diners/${dinerId}`)
  return DinerSchema.parse(data)
}

/**
 * Fetch multiple diners by IDs
 */
export async function getDinersByIds(dinerIds: string[]) {
  // json-server supports querying with id_in parameter
  const params = new URLSearchParams()
  dinerIds.forEach((id) => params.append('id', id))
  
  const data = await fetchAPI<unknown>(`/diners?${params.toString()}`)
  return z.array(DinerSchema).parse(data)
}
