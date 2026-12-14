import { createRouter, createWebHistory } from 'vue-router'
import BoardView from '@/views/BoardView.vue'
import HandoverView from '@/views/HandoverView.vue'
import RacksView from '@/views/RacksView.vue'
import WorkloadView from '@/views/WorkloadView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'board', component: BoardView },
    { path: '/handover', name: 'handover', component: HandoverView },
    { path: '/racks', name: 'racks', component: RacksView },
    { path: '/workload', name: 'workload', component: WorkloadView },
  ],
})

export default router
