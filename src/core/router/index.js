import { createRouter, createWebHistory } from 'vue-router';
import HomeLista from '@/features/home/pages/HomePage.vue'; // ainda vamos criar
import ContaListPage from '@/features/contas/pages/ContaListPage.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeLista
  },
  {
    path: '/lista/:cidade',
    name: 'lista',
    component: ContaListPage,
    props: true
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

export default router;