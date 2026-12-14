import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/story', name: 'story', component: () => import('../views/StoryView.vue') },
  { path: '/handbook', name: 'handbook', component: () => import('../views/HandbookView.vue') },
  { path: '/healing', name: 'healing', component: () => import('../views/HealingView.vue') },
  { path: '/space', name: 'space', component: () => import('../views/SpaceView.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
