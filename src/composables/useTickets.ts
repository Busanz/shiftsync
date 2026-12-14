import { computed } from 'vue'
import { useTicketsQuery } from '@/queries/useTicketsQuery'

export const useTickets = () => {
  const { data, isPending, isError, error, isFetching, refetch } = useTicketsQuery()

  const tickets = computed(() => data.value ?? [])

  const openCount = computed(() => tickets.value.filter((t) => t.status !== 'done').length)
  const blockedCount = computed(() => tickets.value.filter((t) => t.status === 'blocked').length)
  const criticalCount = computed(
    () => tickets.value.filter((t) => t.priority === 'critical').length,
  )
  const overdueCount = computed(() => tickets.value.filter((t) => t.overdue).length)

  const columns = computed(() => [
    { title: 'To do', tickets: tickets.value.filter((t) => t.status === 'todo') },
    { title: 'In progress', tickets: tickets.value.filter((t) => t.status === 'in-progress') },
    { title: 'Blocked', tickets: tickets.value.filter((t) => t.status === 'blocked') },
    { title: 'Done', tickets: tickets.value.filter((t) => t.status === 'done') },
  ])

  return {
    tickets,
    openCount,
    blockedCount,
    criticalCount,
    overdueCount,
    columns,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  }
}
