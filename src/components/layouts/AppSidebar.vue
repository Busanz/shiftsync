<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '@/assets/images/logo_shiftsync.png'
import { LayoutGrid, ClipboardList, Server, Users } from '@lucide/vue'

const props = defineProps<{
  open: boolean
}>()

const navItems = [
  { label: 'Board', to: '/', icon: LayoutGrid },
  { label: 'Handover', to: '/handover', icon: ClipboardList },
  { label: 'Racks', to: '/racks', icon: Server },
  { label: 'Workload', to: '/workload', icon: Users },
]

const asideClass = computed(() =>
  props.open
    ? 'fixed top-14 left-0 z-40 flex h-[calc(100vh-3.5rem)] w-58 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-full'
    : 'hidden md:sticky md:top-0 md:flex md:h-screen md:w-full',
)

const textClass = computed(() => (props.open ? 'flex' : 'flex md:hidden lg:flex'))

const logoRowClass = computed(() =>
  props.open ? 'justify-start' : 'justify-start md:justify-center lg:justify-start',
)

const iconClass = computed(() => (props.open ? 'w-4 h-4' : 'w-8 h-8 md:w-6 md:h-6 lg:w-4 lg:h-4'))
</script>

<template>
  <div class="shrink-0 md:w-20 md:bg-sidebar lg:w-50 xl:w-58">
    <aside
      id="app-sidebar"
      :class="asideClass"
      class="flex-col border-r-[0.5px] border-border bg-sidebar p-3"
    >
      <div :class="logoRowClass" class="flex items-center gap-3 px-1 py-2">
        <img :src="logo" alt="ShiftSync logo" class="size-9" />
        <span
          :class="textClass"
          class="items-center justify-center text-xl font-medium tracking-wide"
        >
          ShiftSync
        </span>
        <span :class="textClass" class="-ml-2 text-2xl font-medium text-secondary">.</span>
      </div>

      <div
        :class="textClass"
        class="mt-6 items-start gap-2 rounded-md border border-border px-3 py-3 xl:px-4"
      >
        <Server
          class="hidden size-5 rotate-90 pt-1 xl:block"
          :stroke-width="1"
          absolute-stroke-width
        />
        <div class="flex flex-col">
          <p class="text-sm font-light text-foreground">DC-01 · Amsterdam</p>
          <p class="text-xs font-extralight text-muted-foreground">Data center operations</p>
        </div>
      </div>

      <nav class="mt-8">
        <p :class="textClass" class="mb-4 px-3 text-xs tracking-widest text-muted-foreground">
          WORKSPACE
        </p>
        <ul class="flex flex-col justify-center space-y-1">
          <li v-for="item in navItems" :key="item.to">
            <RouterLink
              :to="item.to"
              class="flex items-center justify-start gap-3 rounded-lg px-4 py-3 font-extralight hover:bg-primary/10 hover:border-sidebar"
              exact-active-class="route-active"
            >
              <component :is="item.icon" :class="iconClass" :stroke-width="1" />
              <p :class="textClass" class="text-sm">{{ item.label }}</p>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div :class="textClass" class="mt-auto flex-col border-t-[0.5px] border-border py-3">
        <div
          class="flex items-center justify-start gap-2 px-0 text-[10px] text-foreground/8880 xl:px-3"
        >
          <span class="size-2 rounded-full bg-primary" aria-hidden="true"></span>
          Busanz studio
        </div>
        <div class="mt-2 px-0 text-[9px] font-light text-foreground/70 opacity-70 xl:px-3">
          ShiftSync · Operations workspace
        </div>
      </div>
    </aside>
  </div>
</template>
