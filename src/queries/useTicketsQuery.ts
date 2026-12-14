import { useQuery } from '@tanstack/vue-query'
import { fetchTickets } from '@/api/tickets'

export const useTicketsQuery = () =>
  useQuery({
    queryKey: ['tickets'],
    queryFn: fetchTickets,
    refetchInterval: 30_000,
  })
