<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ChevronDown, Languages } from '@lucide/vue'
import { locales, localeNames, type LocaleKey } from '../../config/site'

// The language control for three or more languages: a button that opens a short list.
// Each entry is a plain link to the same page in that language, named in that language.
defineProps<{ current: LocaleKey }>()

const route = useRoute()
const { t } = useI18n()

const root = ref<HTMLElement | null>(null)
const button = ref<HTMLButtonElement | null>(null)
const open = ref(false)

/** The page the visitor is on, in another language. */
function pathIn(locale: LocaleKey) {
  return route.fullPath.replace(/^\/[^/?#]+/, `/${locale}`)
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    button.value?.focus()
  }
}

function onPointerDown(event: PointerEvent) {
  if (open.value && !root.value?.contains(event.target as Node)) {
    open.value = false
  }
}

// Tabbing past the last entry leaves the list, so it closes.
function onFocusOut(event: FocusEvent) {
  if (open.value && event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) {
    open.value = false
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
  <div
    ref="root"
    class="relative"
    @focusout="onFocusOut"
  >
    <button
      ref="button"
      type="button"
      class="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm text-ink"
      :aria-label="`${t('navigation.language')}: ${localeNames[current].name}`"
      :aria-expanded="open"
      aria-controls="language-list"
      data-language-button
      @click="open = !open"
    >
      <Languages :size="18" class="text-muted" aria-hidden="true" />
      <!-- The name shows from 375px. Below that the header has no room for it; under 400px the arrow
           gives way to it. The label for screen readers is always there. -->
      <span class="hidden min-[375px]:inline">{{ localeNames[current].short }}</span>
      <ChevronDown
        :size="16"
        class="hidden text-muted transition-transform min-[400px]:block"
        :class="open ? 'rotate-180' : ''"
        aria-hidden="true"
      />
    </button>

    <ul
      v-show="open"
      id="language-list"
      class="absolute right-0 top-full mt-[13px] min-w-40 rounded-b-md border border-t-0 border-line bg-surface p-1"
    >
      <li
        v-for="locale in locales"
        :key="locale"
      >
        <RouterLink
          :to="pathIn(locale)"
          class="flex min-h-11 items-center justify-between gap-4 whitespace-nowrap rounded-sm px-3 text-sm transition-colors"
          :class="locale === current ? 'font-semibold text-ink' : 'text-muted hover:text-ink'"
          :lang="locale"
          :hreflang="locale"
          :aria-current="locale === current ? 'true' : undefined"
        >
          {{ localeNames[locale].name }}
          <span
            v-if="locale === current"
            class="size-2 rounded-full bg-accent-bright"
            aria-hidden="true"
          />
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
