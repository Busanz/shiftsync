<script setup lang="ts">
import HandoverHeader from '@/components/handover/HandoverHeader.vue'
import HandoverPanel from '@/components/handover/HandoverPanel.vue'
import TaskGroup from '@/components/handover/HandoverTasks.vue'
</script>

<template>
  <HandoverHeader />
  <div class="grid grid-cols-1 xl:grid-cols-2 gap-13">
    <TaskGroup />
    <HandoverPanel @acknowledge="({ note, incoming }) => console.log(note, incoming)" />
  </div>
</template>
