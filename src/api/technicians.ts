import { getTechnicians } from '@/queries/queries'

export const fetchTechnicians = async () => {
  const { data, error } = await getTechnicians()
  if (error) throw error

  return data ?? []
}
