import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/views/auth/Login.vue') },
    { path: '/register', name: 'register', component: () => import('@/views/auth/Register.vue') },
    { path: '/forgot-password', name: 'forgot-password', component: () => import('@/views/auth/ForgotPassword.vue') },
    { path: '/reset-password', name: 'reset-password', component: () => import('@/views/auth/ResetPassword.vue') },
    {
      path: '/',
      component: () => import('@/layouts/AppLayout.vue'),
      meta: { requiresAuth: true },
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import('@/views/Dashboard.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'resume/upload',
          name: 'resume-upload',
          component: () => import('@/views/resume/Upload.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'resume/:id',
          name: 'resume-detail',
          component: () => import('@/views/resume/Detail.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'interview/setup',
          name: 'interview-setup',
          component: () => import('@/views/interview/Setup.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'interview/history',
          name: 'interview-history',
          component: () => import('@/views/interview/History.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'interview/:id',
          name: 'interview-chat',
          component: () => import('@/views/interview/Chat.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'interview/:id/replay',
          name: 'interview-replay',
          component: () => import('@/views/interview/Replay.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'report',
          name: 'report-list',
          component: () => import('@/views/report/List.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'report/:id',
          name: 'report-detail',
          component: () => import('@/views/report/Detail.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'question-bank/search',
          name: 'question-bank-search',
          component: () => import('@/views/questionBank/Search.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'question-bank/ingest',
          name: 'question-bank-ingest',
          component: () => import('@/views/questionBank/Ingest.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'question-bank/templates',
          name: 'question-bank-templates',
          component: () => import('@/views/questionBank/Templates.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'practice/:id',
          name: 'practice-pack',
          component: () => import('@/views/practice/Pack.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
  ],
})

// 路由守卫：未登录跳 /login（M1 计划 §6.5）
router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if ((to.name === 'login' || to.name === 'register') && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

export default router
