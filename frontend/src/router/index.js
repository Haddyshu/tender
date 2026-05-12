import { createRouter, createWebHistory } from 'vue-router'
import TenderGenerator from '../views/TenderGenerator.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: TenderGenerator
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
