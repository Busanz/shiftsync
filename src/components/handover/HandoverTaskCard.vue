<script setup lang="ts">
import type { Component } from 'vue'
import type { Ticket, TicketPriority } from '@/types/types'
import { getInitials } from '@/helpers/getInitials'
import { ShieldAlert, ArrowUp, Minus, ArrowDown } from '@lucide/vue'

defineProps<{
  ticket: Ticket
}>()

const priorityConfig: Record<TicketPriority, { label: string; icon: Component; classes: string }> =
  {
    critical: { label: 'Critical', icon: ShieldAlert, classes: 'bg-red-500/15 text-red-400' },
    high: { label: 'High', icon: ArrowUp, classes: 'bg-amber-500/15 text-amber-300' },
    medium: { label: 'Medium', icon: Minus, classes: 'bg-sky-500/15 text-sky-300' },
    low: { label: 'Low', icon: ArrowDown, classes: 'bg-slate-500/15 text-slate-300' },
  }
</script>

<template>
  <article
    class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl border-[0.5px] border-border bg-sidebar px-4 py-2 transition-colors hover:bg-accent/20"
  >
    <div class="min-w-0 flex-1 space-y-3">
      <h3 class="truncate text-sm font-light">
        {{ ticket.title }}
      </h3>

      <p class="truncate text-[12px] font-light text-muted-foreground">
        OPS-{{ 1042 + Number(ticket.id) }} · {{ ticket.rack }}
      </p>
      <span
        v-if="ticket.overdue"
        class="rounded-md bg-red-500/15 px-2 py-0.5 text-xs font-light text-destructive/75"
      >
        Overdue
      </span>
    </div>

    <div class="flex justify-between shrink-0 items-center gap-4">
      <div
        class="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-extralight"
        :class="priorityConfig[ticket.priority].classes"
      >
        <component :is="priorityConfig[ticket.priority].icon" class="size-4" :stroke-width="1.8" />

        {{ priorityConfig[ticket.priority].label }}
      </div>
      <div
        class="flex size-8 items-center justify-center rounded-full border border-primary/40 bg-teal-500/15 text-[10px] font-extralight text-primary"
        :title="ticket.assignee"
      >
        {{ getInitials(ticket.assignee) }}
      </div>
    </div>
  </article>
</template>
