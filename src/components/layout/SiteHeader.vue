<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Menu, X } from '@lucide/vue'
import LanguageMenu from './LanguageMenu.vue'
import { defaultLocale, locales, localeNames, pages, type LocaleKey } from '../../config/site'
import { scrollToSection, scrollToTop } from '../../composables/sections'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const currentLocale = computed(
  () => (route.meta.locale as LocaleKey | undefined) ?? defaultLocale
)

// With two languages the control is a switch between them; with more it is a list (LanguageMenu).
const nextLocale = computed(
  () => locales.find((locale) => locale !== currentLocale.value) ?? defaultLocale
)

const currentPage = computed(() => route.meta.page as string | undefined)

// Every page ends with the contact block, so the contact button stays on the current page.
const contactLink = computed(() => ({ path: route.path, hash: '#contact' }))

const header = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)

function switchLocale() {
  const target = route.fullPath.replace(/^\/[^/?#]+/, `/${nextLocale.value}`)

  router.push(target)
}

// The router ignores a link to the address the visitor is already at, so a
// visitor who scrolled away and clicks the same link again is scrolled here.
function goToContact() {
  menuOpen.value = false

  if (route.hash === '#contact') {
    scrollToSection('contact')
  }
}

function goToPage(page: string) {
  menuOpen.value = false

  if (currentPage.value === page && !route.hash) {
    scrollToTop()
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
    menuButton.value?.focus()
  }
}

function onPointerDown(event: PointerEvent) {
  if (menuOpen.value && !header.value?.contains(event.target as Node)) {
    menuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
})
</script>

<template>
  <header
    ref="header"
    class="theme-dark sticky top-0 z-50 border-b border-line bg-ground px-4 sm:px-6"
  >
    <!-- The side padding is on the header itself, as on every section and the footer, so the logo and
         the last control stand on the same edges as the page's content. -->
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-2 py-3 md:gap-6">

      <RouterLink
        :to="`/${currentLocale}`"
        class="flex shrink-0 items-center rounded-sm"
        @click="goToPage('home')"
      >
        <img
          src="/images/logo-text.svg"
          alt="EscApe Labs"
          width="1825"
          height="621"
          class="h-9 w-auto md:h-11"
        />
      </RouterLink>

      <!-- The page links sit on the right, next to the language and contact controls. -->
      <nav
        class="ml-auto hidden items-center gap-8 md:flex"
        :aria-label="t('navigation.label')"
      >
        <RouterLink
          v-for="page in pages"
          :key="page"
          :to="`/${currentLocale}/${page}`"
          class="rounded-sm py-2 text-sm underline-offset-8 transition-colors"
          :class="
            currentPage === page
              ? 'text-ink underline decoration-accent-bright decoration-2'
              : 'text-muted hover:text-ink'
          "
          :aria-current="currentPage === page ? 'page' : undefined"
          @click="goToPage(page)"
        >
          {{ t(`navigation.${page}`) }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-1 md:gap-3">
        <LanguageMenu
          v-if="locales.length > 2"
          :current="currentLocale"
        />

        <button
          v-else
          type="button"
          class="inline-flex h-11 min-w-11 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm"
          :aria-label="t('navigation.switchLanguage')"
          @click="switchLocale"
        >
          <template
            v-for="(locale, index) in locales"
            :key="locale"
          >
            <span
              v-if="index > 0"
              class="text-muted"
              aria-hidden="true"
            >/</span>
            <span :class="currentLocale === locale ? 'font-semibold text-ink' : 'text-muted'">{{ localeNames[locale].short }}</span>
          </template>
        </button>

        <RouterLink
          :to="contactLink"
          class="hidden h-11 items-center whitespace-nowrap rounded-md px-2 text-sm font-semibold text-accent-bright transition-colors hover:text-ink min-[360px]:inline-flex md:h-10 md:bg-accent md:px-4 md:text-on-accent md:hover:bg-accent-hover md:hover:text-on-accent md:active:translate-y-px"
          @click="goToContact"
        >
          {{ t('navigation.contact') }}
        </RouterLink>

        <button
          ref="menuButton"
          type="button"
          class="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
          :aria-label="menuOpen ? t('navigation.closeMenu') : t('navigation.openMenu')"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="24" aria-hidden="true" />
          <Menu v-else :size="24" aria-hidden="true" />
        </button>
      </div>

    </div>

    <nav
      v-show="menuOpen"
      id="mobile-navigation"
      class="-mx-4 border-t border-line px-4 pb-6 pt-2 sm:-mx-6 sm:px-6 md:hidden"
      :aria-label="t('navigation.label')"
    >
      <!-- The logo is the way home on wide screens; the menu names it for phones. -->
      <RouterLink
        v-for="page in ['home', ...pages]"
        :key="page"
        :to="page === 'home' ? `/${currentLocale}` : `/${currentLocale}/${page}`"
        class="flex min-h-12 items-center justify-between border-b border-line"
        :class="currentPage === page ? 'font-semibold text-ink' : 'text-muted'"
        :aria-current="currentPage === page ? 'page' : undefined"
        @click="goToPage(page)"
      >
        {{ t(`navigation.${page}`) }}
        <span
          v-if="currentPage === page"
          class="size-2 rounded-full bg-accent-bright"
          aria-hidden="true"
        />
      </RouterLink>

      <RouterLink
        :to="contactLink"
        class="mt-6 flex min-h-12 items-center justify-center rounded-md bg-accent px-4 font-semibold text-on-accent active:translate-y-px"
        @click="goToContact"
      >
        {{ t('navigation.contact') }}
      </RouterLink>
    </nav>
  </header>
</template>
