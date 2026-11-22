import { createRouter, createWebHistory } from 'vue-router'
import i18n from '../locales'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/zh-TW',
    },
    {
      path: '/zh-TW',
      component: () => import('../pages/Home.vue'),
      meta: { locale: 'zh-TW' },
    },
    {
      path: '/en',
      component: () => import('../pages/Home.vue'),
      meta: { locale: 'en' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/zh-TW',
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
  
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const locale = to.meta.locale as string | undefined

  if (locale) {
    i18n.global.locale.value = locale as 'zh-TW' | 'en'
    document.documentElement.lang = locale
  }
})

export default router