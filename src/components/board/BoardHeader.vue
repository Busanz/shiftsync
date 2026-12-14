<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Plus, RefreshCw, ClipboardList, ArrowRight } from '@lucide/vue'
</script>

<template>
  <div class="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="mb-2 text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
        Operations / Live board
      </p>
      <h1 class="text-3xl font-medium tracking-wide">Shift board</h1>
      <p class="mt-2 text-sm text-muted-foreground">
        A clear view of what's next. Nothing left behind.
      </p>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <button type="button" class="outlineButton">
        <Plus class="size-4" aria-hidden="true" />
        <span class="hidden lg:inline">New ticket</span>
      </button>

      <button
        type="button"
        class="outlineButton"
        title="Refresh shift data"
        aria-label="Refresh shift data"
      >
        <RefreshCw class="size-4" aria-hidden="true" />
        <span class="hidden lg:inline">Refresh</span>
      </button>

      <RouterLink to="/handover" class="primaryButton">
        <ClipboardList class="size-4 hidden lg:inline" aria-hidden="true" />
        <span>Prepare handover</span>
        <ArrowRight class="size-4" aria-hidden="true" />
      </RouterLink>
    </div>
  </div>
</template>
