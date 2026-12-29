<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { X } from '@lucide/vue'
import SiteHeader from '../components/layout/SiteHeader.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

// The router sends an unknown address to the home page and marks it with ?missing=1.
const pageMissing = computed(() => route.query.missing !== undefined)

// Closing the notice takes the mark out of the address, so a reload does not bring it back.
function dismissMissing() {
  const { missing: _missing, ...query } = route.query

  router.replace({ path: route.path, query, hash: route.hash })
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-on-accent"
    >
      {{ t('a11y.skip') }}
    </a>

    <SiteHeader />

    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <div
        v-if="pageMissing"
        class="border-b border-line bg-surface px-4 sm:px-6"
        role="status"
      >
        <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 py-2">
          <p class="text-sm">{{ t('notFound.message') }}</p>

          <button
            type="button"
            class="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-ink"
            :aria-label="t('notFound.dismiss')"
            @click="dismissMissing"
          >
            <X :size="18" aria-hidden="true" />
          </button>
        </div>
      </div>

      <slot />
    </main>

    <SiteFooter />
  </div>
</template>
