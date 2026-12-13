import { createRouter, createWebHistory } from 'vue-router'
import i18n from '../locales'
import { scrollToSection } from '../composables/sections'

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
    // Unknown pages stay in the language the visitor was already reading.
    {
      path: '/en/:rest(.+)',
      redirect: '/en',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/zh-TW',
    },
  ],
  scrollBehavior(to, from) {
    if (to.hash) {
      // scrollIntoView honors each section's scroll-margin-top (the sticky
      // header offset); the router's own `el` option ignores it.
      scrollToSection(to.hash.slice(1))

      return false
    }

    // Switching language keeps the reader where they were on the page.
    if (
      from.meta.locale &&
      to.meta.locale &&
      from.meta.locale !== to.meta.locale
    ) {
      return false
    }

    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const locale = to.meta.locale as string | undefined

  if (locale) {
    i18n.global.locale.value = locale as 'zh-TW' | 'en'
    document.documentElement.lang = locale
    document.title = i18n.global.t('meta.title')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', i18n.global.t('meta.description'))
  }
})

export default router
