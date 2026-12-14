export type TicketStatus = 'todo' | 'in-progress' | 'blocked' | 'done'
export type TicketPriority = 'critical' | 'high' | 'medium' | 'low'
export type TaskGroupKey = 'critical' | 'blocked' | 'overdue'

export type Ticket = {
  id: string
  title: string
  status: TicketStatus
  priority: TicketPriority
  rack: string
  assignee: string
  overdue: boolean
  blockedNote?: string
}
export type Technician = {
  id: number
  created_at: string
  technicians_name: string
  technicians_role: string
}

export type HandoverTask = {
  id: string
  key: string
  title: string
  location: string
  priority: TicketStatus
  group: TaskGroupKey
  assignee: string
  note?: string
}
