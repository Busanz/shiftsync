<script setup lang="ts">
import { computed } from 'vue'
import { Sun, ChevronDown, PanelLeftOpen, PanelRightOpen } from '@lucide/vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTechnicians } from '@/composables/useTechnicians'

defineProps<{
  menuOpen: boolean
}>()

const emit = defineEmits<{
  toggleMenu: []
}>()

const { technicians, selectedIndex, selectedTechnician } = useTechnicians()

const selectedValue = computed({
  get: () => String(selectedIndex.value),
  set: (value: string) => {
    selectedIndex.value = Number(value)
  },
})
</script>

<template>
  <header
    :class="menuOpen ? 'md:-ml-18 lg:ml-0 lg:pl-8' : ''"
    class="flex h-14 items-center justify-between border-b-[0.5px] border-border bg-sidebar px-8 max-lg:sticky max-lg:top-0 max-lg:z-50"
  >
    <div class="flex items-center gap-3 text-sm">
      <button
        type="button"
        class="flex -ml-2 size-9 items-center justify-center rounded-lg hover:bg-accent hover:text-accent-foreground lg:hidden"
        :aria-expanded="menuOpen"
        aria-controls="app-sidebar"
        aria-label="Toggle navigation menu"
        @click="emit('toggleMenu')"
      >
        <PanelRightOpen v-if="menuOpen" class="size-5" :stroke-width="1.5" />
        <PanelLeftOpen v-else class="size-5" :stroke-width="1.5" />
      </button>

      <Sun class="size-5 text-amber-300" />
      <span class="font-extralight hidden sm:inline">Day shift</span>
      <span class="text-slate-400">07:00 - 15:00</span>
    </div>

    <div class="flex items-center gap-3">
      <span class="text-sm text-muted-foreground hidden sm:inline font-extralight">Acting as</span>

      <DropdownMenu v-if="selectedTechnician">
        <DropdownMenuTrigger as-child>
          <button
            type="button"
            class="flex items-center justify-between sm:min-w-40.5 rounded-lg px-1.5 py-1 hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Switch technician"
          >
            <div
              class="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs text-primary font-extralight"
            >
              {{ selectedTechnician.initials }}
            </div>
            <span class="text-sm font-light hidden sm:inline">{{ selectedTechnician.name }}</span>
            <ChevronDown class="size-4 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" class="w-64 rounded-b-lg rounded-t-none border-none mt-1">
          <DropdownMenuRadioGroup v-model="selectedValue">
            <DropdownMenuRadioItem
              v-for="(tech, index) in technicians"
              :key="index"
              :value="String(index)"
              class="cursor-pointer rounded-md focus:bg-primary focus:text-foreground data-highlighted:bg-accent/10 data-highlighted:text-foreground data-[state=checked]:bg-primary/5"
            >
              <div class="flex items-center gap-4">
                <div
                  class="flex size-7 items-center justify-center rounded-full bg-primary/20 text-[10px] text-primary"
                >
                  {{ tech.initials }}
                </div>
                <div class="flex flex-col">
                  <span class="text-sm font-light leading-tight">{{ tech.name }}</span>
                  <span class="text-xs text-muted-foreground font-extralight">{{ tech.role }}</span>
                </div>
              </div>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </header>
</template>
