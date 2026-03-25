import {
  createRouter,
  createWebHistory,
  createWebHashHistory,
  type RouteRecordRaw
} from 'vue-router'
import { routerss } from './routes'

const routes: RouteRecordRaw[] = routerss

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
