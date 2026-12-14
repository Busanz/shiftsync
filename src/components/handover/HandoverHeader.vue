<script setup lang="ts">
import { Printer } from '@lucide/vue'
</script>

<template>
  <div class="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="mb-2 text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
        Operations / Shift transition
      </p>
      <h1 class="text-3xl font-medium tracking-wide">Shift handover</h1>
      <p class="mt-2 text-sm text-muted-foreground">
        The context your next shift needs to keep things moving.
      </p>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <button type="button" class="outlineButton">
        <Printer class="size-4" aria-hidden="true" />
        <span class="hidden lg:inline">Print Handover</span>
      </button>
    </div>
  </div>
</template>
