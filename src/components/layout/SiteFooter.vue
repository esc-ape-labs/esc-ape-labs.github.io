<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { contactEmail, pages } from '../../config/site'
import { scrollToSection, scrollToTop } from '../../composables/sections'

const route = useRoute()
const { t, locale } = useI18n()
const year = new Date().getFullYear()

const links = computed(() => [
  { key: 'home', to: `/${locale.value}` },
  ...pages.map((page) => ({ key: page as string, to: `/${locale.value}/${page}` })),
])

// The router ignores a link to the address the visitor is already at.
function goToPage(page: string) {
  if (route.meta.page === page && !route.hash) {
    scrollToTop()
  }
}

function goToContact() {
  if (route.hash === '#contact') {
    scrollToSection('contact')
  }
}
</script>

<template>
  <footer class="theme-dark border-t border-line bg-ground px-4 sm:px-6">
    <div class="mx-auto flex max-w-6xl flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">

      <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <!-- Decorative: the studio name beside it is the text. -->
        <img
          src="/images/logo.svg"
          alt=""
          width="1139"
          height="800"
          loading="lazy"
          class="h-16 w-auto self-start sm:h-20 sm:self-center"
        />

        <div>
          <p class="text-lg font-semibold">EscApe Labs</p>

          <p class="mt-2 text-sm text-muted">
            {{ t('footer.tagline') }}
          </p>

          <a
            :href="`mailto:${contactEmail}`"
            class="mt-4 inline-flex min-h-11 items-center text-sm text-ink underline decoration-accent-bright underline-offset-4 [overflow-wrap:anywhere] hover:text-accent-bright"
          >
            {{ contactEmail }}
          </a>
        </div>
      </div>

      <nav
        class="flex flex-wrap gap-x-8 gap-y-1"
        :aria-label="t('navigation.footerLabel')"
      >
        <RouterLink
          v-for="link in links"
          :key="link.key"
          :to="link.to"
          class="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
          @click="goToPage(link.key)"
        >
          {{ t(`navigation.${link.key}`) }}
        </RouterLink>

        <RouterLink
          :to="{ path: route.path, hash: '#contact' }"
          class="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
          @click="goToContact"
        >
          {{ t('navigation.contact') }}
        </RouterLink>
      </nav>

    </div>

    <div class="mx-auto max-w-6xl border-t border-line py-6 text-sm text-muted">
      © {{ year }} EscApe Labs. {{ t('footer.copyright') }}
    </div>
  </footer>
</template>
