<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="relative mt-10 bg-sidebar px-8 py-6 text-sm font-extralight text-muted-foreground before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-border"
  >
    <div class="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p>&copy; {{ year }} ShiftSync. All rights reserved.</p>

      <nav aria-label="Footer" class="flex items-center gap-6">
        <RouterLink to="/" class="transition-colors hover:text-foreground">Home</RouterLink>
        <RouterLink to="/handover" class="transition-colors hover:text-foreground">
          Handover
        </RouterLink>
        <a href="#" class="transition-colors hover:text-foreground">Support</a>
      </nav>
    </div>
  </footer>
</template>
