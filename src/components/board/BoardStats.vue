<script setup lang="ts">
import StatCard from '@/components/board/StatCard.vue'
import { useTickets } from '@/composables/useTickets'
import {
  Ticket,
  OctagonExclamationPoint,
  ShieldExclamationPoint,
  ClockExclamationPoint,
} from '@lucide/vue'

const { openCount, blockedCount, criticalCount, overdueCount } = useTickets()
</script>

<template>
  <section class="mb-5 grid grid-cols-2 gap-2 xl:gap-3 xl:grid-cols-4">
    <StatCard
      label="Open tasks"
      :value="openCount"
      hint="Across all technicians"
      :icon="Ticket"
      icon-bg="bg-chart-4/10"
      icon-color="text-chart-4"
    />
    <StatCard
      label="Blocked"
      :value="blockedCount"
      hint="Waiting on a dependency"
      :icon="OctagonExclamationPoint"
      icon-bg="bg-chart-5/10"
      icon-color="text-chart-5"
    />
    <StatCard
      label="Critical"
      :value="criticalCount"
      hint="Immediate attention needed"
      :icon="ShieldExclamationPoint"
      icon-bg="bg-destructive/10"
      icon-color="text-destructive"
    />
    <StatCard
      label="Overdue"
      :value="overdueCount"
      hint="Past their due time"
      :icon="ClockExclamationPoint"
      icon-bg="bg-chart-1/10"
      icon-color="text-chart-1"
    />
  </section>
</template>
