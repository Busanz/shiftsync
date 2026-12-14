<script setup lang="ts">
import type { Component } from 'vue'

import { ShieldAlert, ArrowUp, Minus, ArrowDown, Clock, Server } from '@lucide/vue'
import type { Ticket, TicketPriority } from '@/types/types'
import { getInitials } from '@/helpers/getInitials'

const props = defineProps<{
  ticket: Ticket
}>()

const priorityConfig: Record<TicketPriority, { label: string; icon: Component; classes: string }> =
  {
    critical: { label: 'Critical', icon: ShieldAlert, classes: 'bg-red-500/15 text-red-400' },
    high: { label: 'High', icon: ArrowUp, classes: 'bg-amber-500/15 text-amber-300' },
    medium: { label: 'Medium', icon: Minus, classes: 'bg-sky-500/15 text-sky-300' },
    low: { label: 'Low', icon: ArrowDown, classes: 'bg-slate-500/15 text-slate-300' },
  }

const priority = priorityConfig[props.ticket.priority]
const initials = getInitials(props.ticket.assignee)
</script>

<template>
  <article
    class="flex flex-col gap-1 sm:gap-2 rounded-xl bg-sidebar p-3 lg:p-5 border-[0.5px] border-border"
  >
    <p class="text-xs text-muted-foreground">OPS-{{ 1042 + Number(ticket.id) }}</p>
    <h1 class="mt-1 font-extralight text-sm tracking-wide text-foreground">
      {{ ticket.title }}
    </h1>

    <div class="mt-3 flex items-center justify-between gap-2">
      <span
        :class="priority.classes"
        class="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-light tracking-wider w-full max-w-20"
      >
        <component :is="priority.icon" class="size-3" aria-hidden="true" />
        {{ priority.label }}
      </span>

      <span
        v-if="ticket.overdue"
        class="inline-flex items-center gap-1 text-xs text-destructive/75"
      >
        <Clock class="size-3" aria-hidden="true" />
        Overdue
      </span>
    </div>

    <p class="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
      <Server class="size-3" aria-hidden="true" />
      {{ ticket.rack }}
    </p>

    <p
      v-if="ticket.blockedNote"
      class="mt-3 rounded-r border-l-2 border-chart-4 bg-chart-4/10 px-2 py-1.5 text-xs text-chart-4 font-light tracking-wider"
    >
      {{ ticket.blockedNote }}
    </p>

    <div class="mt-3 flex items-center gap-2 border-t border-border pt-3">
      <span
        class="flex size-6 items-center justify-center rounded-full bg-primary/20 text-[10px] font-light text-primary"
      >
        {{ initials }}
      </span>
      <span class="text-xs text-muted-foreground">{{ ticket.assignee }}</span>
    </div>
  </article>
</template>
