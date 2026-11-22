<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const currentLocale = computed(() =>
  route.path.startsWith('/en') ? 'en' : 'zh-TW'
)

const nextLocale = computed(() =>
  currentLocale.value === 'en' ? 'zh-TW' : 'en'
)

const navigation = [
  { key: 'services', hash: 'services' },
  { key: 'portfolio', hash: 'portfolio' },
  { key: 'products', hash: 'products' },
  { key: 'about', hash: 'about' },
]

function switchLocale() {
  const target = route.fullPath.replace(
    /^\/(zh-TW|en)(?=\/|$)/,
    `/${nextLocale.value}`
  )

  router.push(target)
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">

      <RouterLink
        :to="`/${currentLocale}`"
        class="text-xl font-bold tracking-tight text-white"
      >
        EscApe Labs<span class="text-sky-400">.</span>
      </RouterLink>

      <nav class="hidden items-center gap-7 md:flex">
        <RouterLink
          v-for="item in navigation"
          :key="item.key"
          :to="`/${currentLocale}#${item.hash}`"
          class="text-sm text-slate-300 transition hover:text-sky-400"
        >
          {{ t(`navigation.${item.key}`) }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-4">
        <button
          @click="switchLocale"
          class="text-sm font-medium text-slate-300 hover:text-sky-400"
          :aria-label="nextLocale === 'en' ? 'Switch to English' : '切換至繁體中文'"
        >
          {{ currentLocale === 'en' ? '繁中' : 'EN' }}
        </button>

        <RouterLink
          :to="`/${currentLocale}#contact`"
          class="rounded-md bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          {{ t('navigation.contact') }}
        </RouterLink>
      </div>

    </div>
  </header>
</template>
