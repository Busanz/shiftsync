<script setup lang="ts">
import BoardColumn from '@/components/board/BoardColumn.vue'
import { useTickets } from '@/composables/useTickets'

const { columns } = useTickets()
</script>

<template>
  <section class="grid grid-cols-1 gap-2 lg:gap-3 md:grid-cols-2 xl:grid-cols-4">
    <BoardColumn
      v-for="column in columns"
      :key="column.title"
      :title="column.title"
      :tickets="column.tickets"
    />
  </section>
</template>
