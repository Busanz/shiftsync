import { useQuery } from '@tanstack/vue-query'
import { fetchTechnicians } from '@/api/technicians'

export const useTechniciansQuery = () =>
  useQuery({
    queryKey: ['technicians'],
    queryFn: fetchTechnicians,
  })
