import { createRouter, createWebHistory } from 'vue-router'
import HomeLista from '@/components/HomeLista.vue'
import ListaFortaleza from '@/components/ListaFortaleza.vue'
import ListaSalvador from '@/components/ListaSalvador.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeLista
  },
  {
    path: '/fortaleza',
    name: 'fortaleza',
    component: ListaFortaleza
  },
  {
    path: '/salvador',
    name: 'salvador',
    component: ListaSalvador
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
