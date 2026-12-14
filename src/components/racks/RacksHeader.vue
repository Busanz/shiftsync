<script setup lang="ts">
import { Server } from '@lucide/vue'
</script>

<template>
  <div class="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="mb-2 text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
        Infrastructure / Rack overview
      </p>
      <h1 class="text-3xl font-medium tracking-wide">Racks</h1>
      <p class="mt-2 text-sm text-muted-foreground">
        Four racks. Two halls. Every task in its place.
      </p>
    </div>

    <div class="flex shrink-0 items-center gap-2 font-extralight text-sm">
      <Server
        class="hidden size-5 rotate-90 pt-1 xl:block"
        :stroke-width="1"
        absolute-stroke-width
      />
      <span>DC-01 Amsterdam</span>
    </div>
  </div>
</template>
