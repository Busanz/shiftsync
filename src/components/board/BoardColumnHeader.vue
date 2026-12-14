<script setup lang="ts">
import { LayoutGrid, ListFilter, ChevronDown } from '@lucide/vue'
import { useTickets } from '@/composables/useTickets'

const { tickets } = useTickets()
</script>

<template>
  <div class="flex items-center justify-between border-b border-border py-2 mb-8">
    <div class="flex items-center gap-2 text-sm font-light">
      <LayoutGrid :size="15" />
      All tasks
      <span class="text-md font-normal text-muted-foreground">{{ tickets.length }} items</span>
    </div>
    <div class="flex items-center gap-3">
      <span class="size-2 rounded-full bg-primary" aria-hidden="true"></span>

      <span class="hidden text-xs text-muted-foreground sm:inline"> Shift data up to date </span>

      <button
        type="button"
        aria-label="Board view options"
        class="inline-flex h-7 items-center justify-center gap-2 rounded-md px-2 text-xs font-medium transition-colors hover:bg-primary/10 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <ListFilter :size="13" />
        <ChevronDown :size="10" />
      </button>
    </div>
  </div>
</template>
