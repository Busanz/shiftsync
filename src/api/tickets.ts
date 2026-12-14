import type { Ticket, TicketPriority, TicketStatus } from '@/types/types'
import { getTickets, type TicketsQueryType } from '@/queries/queries'

type TicketRow = TicketsQueryType[number]

const toTicket = (row: TicketRow): Ticket => {
  const status = row.tickets_status as TicketStatus
  const priority = row.tickets_priority as TicketPriority

  const overdue =
    row.tickets_status !== 'done' &&
    row.tickets_due_at !== null &&
    new Date(row.tickets_due_at) < new Date()

  const rackText = row.rack
    ? [row.rack.racks_hall, row.rack.racks_name, row.tickets_rack_unit].filter(Boolean).join(' / ')
    : 'No rack'

  return {
    id: String(row.id),
    title: row.tickets_title,
    status,
    priority,
    rack: rackText,
    assignee: row.assignee?.technicians_name ?? 'Unassigned',
    overdue,
    blockedNote: row.tickets_blocked_note ?? undefined,
  }
}

export const fetchTickets = async () => {
  const { data, error } = await getTickets()
  if (error) throw error

  return (data ?? []).map(toTicket)
}
