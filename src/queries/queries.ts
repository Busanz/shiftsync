import { type QueryData } from '@supabase/supabase-js'
import { supabase } from '@/api/supabase'

export const getTickets = async () => {
  return supabase
    .from('td_ss_tickets')
    .select(
      `
      id,
      tickets_title,
      tickets_status,
      tickets_priority,
      tickets_rack_unit,
      tickets_due_at,
      tickets_blocked_note,
      rack:td_ss_racks(racks_hall, racks_name),
      assignee:td_ss_technicians(technicians_name)
      `,
    )
    .order('id')
}

export const getTechnicians = async () => {
  return supabase
    .from('td_ss_technicians')
    .select('*')
    .order('technicians_name', { ascending: true })
}

export type TicketsQueryType = QueryData<ReturnType<typeof getTickets>>
export type TechnicianType = QueryData<ReturnType<typeof getTechnicians>>
