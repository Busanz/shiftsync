<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  label: string
  value: number
  hint: string
  icon: Component
  iconBg: string
  iconColor: string
}>()
</script>

<template>
  <div class="rounded-xl border-[0.5px] border-border bg-sidebar p-3 sm:p-5">
    <p class="flex w-full justify-between text-sm text-accent/70 font-light">
      {{ label }}
      <span :class="['rounded-sm p-2', iconBg]">
        <component :is="icon" :size="18" :strock-width="1" :class="iconColor" />
      </span>
    </p>
    <p class="-mt-1 lg:mt-1 text-3xl lg:text-4xl font-light tabular-nums">
      {{ String(value).padStart(2, '0') }}
    </p>
    <p
      class="mt-1 text-xs font-extralight"
      :class="label === 'Critical' ? 'text-primary/60' : 'text-muted-foreground'"
    >
      {{ hint }}
    </p>
  </div>
</template>
