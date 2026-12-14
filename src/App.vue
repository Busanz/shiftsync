<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppSidebar from './components/layouts/AppSidebar.vue'
import AppTopBar from './components/layouts/AppTopBar.vue'

const menuOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <div class="flex min-h-screen w-full">
    <div
      v-if="menuOpen"
      class="fixed inset-x-0 top-14 bottom-0 z-30 bg-black/50 lg:hidden"
      aria-hidden="true"
      @click="menuOpen = false"
    ></div>
    <AppSidebar :open="menuOpen" />

    <div class="flex min-w-0 flex-1 flex-col w-full">
      <AppTopBar :menu-open="menuOpen" @toggle-menu="menuOpen = !menuOpen" />
      <main class="flex flex-col flex-1 w-full p-5 lg:p-7 xl:px-10 xl:pt-10 xl:pb-0">
        <RouterView />
      </main>
      <footer
        class="relative mt-10 flex justify-center bg-sidebar p-6 text-muted-foreground before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-border"
      >
        This is the footer
      </footer>
    </div>
  </div>
</template>
