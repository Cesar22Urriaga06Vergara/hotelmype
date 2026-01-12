import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Login en raíz
    { path: '/', name: 'login', component: () => import('@/pages/Login.vue') },
    {
      path: '/admin',
      component: () => import('@/layouts/default.vue'),
      children: [
        { path: 'dashboard', name: 'dashboard', component: () => import('@/pages/admin/Dashboard.vue') },
        { path: 'usuarios',  name: 'usuarios',  component: () => import('@/pages/admin/Usuarios.vue') },
        { path: 'reservas',  name: 'reservas',  component: () => import('@/pages/admin/Reservas.vue') },
        { path: 'pagos',     name: 'pagos',     component: () => import('@/pages/admin/Pagos.vue') },
        { path: 'facturacion', name: 'facturacion', component: () => import('@/pages/admin/Facturacion.vue') },
      ],
    },
  ],
})

export default router
