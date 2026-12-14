<script setup lang="ts">
import BoardHeader from '@/components/board/BoardHeader.vue'
import BoardStats from '@/components/board/BoardStats.vue'
import BoardColumns from '@/components/board/BoardColumns.vue'
import BoardColumnHeader from '@/components/board/BoardColumnHeader.vue'
</script>

<template>
  <div>
    <BoardHeader />
    <BoardStats />
    <BoardColumnHeader />
    <BoardColumns />
  </div>
</template>
