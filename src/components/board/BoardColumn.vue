<script setup lang="ts">
import type { Ticket } from '@/types/types'
import TicketCard from '@/components/board/TicketCard.vue'

defineProps<{
  title: string
  tickets: Ticket[]
}>()
</script>

<template>
  <section>
    <h2 class="mb-3 flex items-center gap-2 text-sm font-light">
      {{ title }}
      <span class="rounded bg-sidebar px-2 text-xs text-muted-foreground">
        {{ tickets.length }}
      </span>
    </h2>

    <div class="space-y-3">
      <TicketCard v-for="ticket in tickets" :key="ticket.id" :ticket="ticket" />
      <p v-if="tickets.length === 0" class="text-sm text-muted-foreground">No tickets</p>
    </div>
  </section>
</template>
