<script setup lang="ts">
import { computed } from 'vue'
import { ChevronDown, CircleAlert, Tickets, LoaderCircle, BadgeQuestionMark } from '@lucide/vue'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { useTickets } from '@/composables/useTickets'
import HandoverTaskCard from './HandoverTaskCard.vue'

const { columns, isPending, isError } = useTickets()

const columnMeta: Record<string, { icon: typeof LoaderCircle; iconClass: string }> = {
  'To do': { icon: Tickets, iconClass: 'text-chart-4' },
  'In progress': { icon: LoaderCircle, iconClass: 'text-chart-5' },
  Blocked: { icon: CircleAlert, iconClass: 'text-chart-1' },
}

const groups = computed(() =>
  columns.value
    .filter((column) => column.title !== 'Done')
    .map((column) => ({
      ...column,
      ...(columnMeta[column.title] ?? {
        icon: BadgeQuestionMark,
        iconClass: 'text-destructive',
      }),
    })),
)
</script>

<template>
  <p v-if="isPending" class="text-sm font-extralight text-muted-foreground">Loading tasks...</p>
  <p v-else-if="isError" class="text-sm text-chart-1">Could not load tasks.</p>

  <section v-else>
    <div class="mb-5">
      <h1 class="text-md pb-2 font-light">Outgoing shift summary</h1>
      <p class="text-[13px] font-extralight text-muted-foreground">Day shift · 07:00 - 15:00</p>
    </div>
    <Collapsible
      v-for="group in groups"
      :key="group.title"
      class="border-b border-border pb-4 last:border-b-0"
    >
      <CollapsibleTrigger class="group flex w-full items-center justify-between py-4">
        <div class="flex items-center gap-3">
          <component :is="group.icon" class="size-4" :class="group.iconClass" :stroke-width="1.5" />
          <span class="text-sm font-light">{{ group.title }}</span>
          <span class="rounded bg-muted px-2 py-0.5 text-xs text-primary">
            {{ group.tickets.length }}
          </span>
        </div>

        <ChevronDown
          class="size-4 text-muted-foreground transition-transform duration-200 group-data-[state=closed]:-rotate-90"
        />
      </CollapsibleTrigger>

      <CollapsibleContent class="space-y-3 pt-2">
        <p v-if="!group.tickets.length" class="px-1 text-sm font-extralight text-muted-foreground">
          No tasks here.
        </p>
        <HandoverTaskCard v-for="ticket in group.tickets" :key="ticket.id" :ticket="ticket" />
      </CollapsibleContent>
    </Collapsible>
  </section>
</template>
