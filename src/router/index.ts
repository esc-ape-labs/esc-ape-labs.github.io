import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import i18n, { messages, type Locale } from '../locales'
import { defaultLocale, locales, pages, type PageKey } from '../config/site'
import { scrollToSection } from '../composables/sections'

const pageComponents: Record<PageKey, () => Promise<unknown>> = {
  services: () => import('../pages/Services.vue'),
  about: () => import('../pages/About.vue'),
  products: () => import('../pages/Products.vue'),
}

// Every page exists once per language: /zh-TW, /zh-TW/services, /en, /en/services, ...
const localizedRoutes: RouteRecordRaw[] = locales.flatMap((locale) => [
  {
    path: `/${locale}`,
    component: () => import('../pages/Home.vue'),
    meta: { locale, page: 'home' },
  },
  ...pages.map((page) => ({
    path: `/${locale}/${page}`,
    component: pageComponents[page],
    meta: { locale, page },
  })),
])

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: `/${defaultLocale}`,
    },
    ...localizedRoutes,
    // Unknown pages go to the home page of the language the visitor was already reading, with a
    // mark in the address that makes the layout say so (see SiteLayout.vue).
    ...locales
      .filter((locale) => locale !== defaultLocale)
      .map((locale) => ({
        path: `/${locale}/:rest(.+)`,
        redirect: { path: `/${locale}`, query: { missing: '1' } },
      })),
    {
      path: '/:pathMatch(.*)*',
      redirect: { path: `/${defaultLocale}`, query: { missing: '1' } },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Back and forward return to where the visitor was on that page.
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      // scrollIntoView honors each section's scroll-margin-top (the sticky
      // header offset); the router's own `el` option ignores it.
      scrollToSection(to.hash.slice(1))

      return false
    }

    // Switching language keeps the reader where they were on the page.
    if (from.meta.page === to.meta.page && from.meta.locale !== to.meta.locale) {
      return false
    }

    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const locale = to.meta.locale as Locale | undefined
  const page = to.meta.page as 'home' | PageKey | undefined

  if (locale && page) {
    i18n.global.locale.value = locale
    document.documentElement.lang = locale

    // Read straight from the language file: the titles contain "|", which the
    // message formatter would take as a separator between plural forms.
    const { title, description } = messages[locale].meta[page]
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }
})

export default router
