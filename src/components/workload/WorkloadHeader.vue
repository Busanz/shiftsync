<script setup lang="ts">
import { Users } from '@lucide/vue'
import { useTechnicians } from '@/composables/useTechnicians'
const { numberOfTechnicians } = useTechnicians()
</script>

<template>
  <div class="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="mb-2 text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
        Team / Shift capacity
      </p>
      <h1 class="text-3xl font-medium tracking-wide">Team workload</h1>
      <p class="mt-2 text-sm text-muted-foreground">Balance the work. Keep the shift moving.</p>
    </div>

    <div class="flex shrink-0 items-center gap-2 font-extralight text-sm">
      <Users class="size-3" aria-hidden="true" />
      <span>0{{ numberOfTechnicians }} - Number of team members</span>
    </div>
  </div>
</template>
