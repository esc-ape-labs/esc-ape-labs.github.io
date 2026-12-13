<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Copy, Mail } from '@lucide/vue'
import { contactEmail } from '../config/site'
import { useMailto } from '../composables/contact'

// The closing block of every page. The header's contact button scrolls to it.
const { t } = useI18n()
const mailto = useMailto()

const contactFacts = ['location', 'response', 'languages']

const copyState = ref<'idle' | 'copied' | 'failed'>('idle')
let copyTimer: number | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail)
    copyState.value = 'copied'
  } catch {
    copyState.value = 'failed'
  }

  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copyState.value = 'idle'
  }, 4000)
}

onBeforeUnmount(() => {
  window.clearTimeout(copyTimer)
})
</script>

<template>
  <section id="contact" class="scroll-mt-20 px-4 sm:px-6">
    <div class="mx-auto max-w-6xl">
      <div class="section-rule" aria-hidden="true" />

      <div class="grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
            {{ t('contact.title') }}
          </h2>

          <p class="mt-6 leading-relaxed text-muted">
            {{ t('contact.description') }}
          </p>

          <p class="mt-4 leading-relaxed text-muted">
            {{ t('contact.include') }}
          </p>
        </div>

        <div class="lg:pt-2">
          <a
            :href="mailto"
            class="inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            <Mail :size="18" aria-hidden="true" />
            {{ t('contact.cta') }}
          </a>

          <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              :href="mailto"
              class="inline-flex min-h-11 items-center text-ink underline decoration-accent-bright underline-offset-4 [overflow-wrap:anywhere] hover:text-accent-bright"
            >
              {{ contactEmail }}
            </a>

            <button
              type="button"
              class="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-sm transition-colors hover:border-muted"
              @click="copyEmail"
            >
              <Check v-if="copyState === 'copied'" :size="16" aria-hidden="true" />
              <Copy v-else :size="16" aria-hidden="true" />
              {{ copyState === 'copied' ? t('contact.copied') : t('contact.copy') }}
            </button>
          </div>

          <!-- Announces the result to screen readers; only a failure is shown on screen, since success is on the button. -->
          <p class="mt-3 min-h-5 text-sm text-muted" aria-live="polite">
            <template v-if="copyState === 'failed'">{{ t('contact.copyFailed') }}</template>
            <span v-else-if="copyState === 'copied'" class="sr-only">{{ t('contact.copied') }}</span>
          </p>

          <h3 class="sr-only">{{ t('contact.factsLabel') }}</h3>

          <dl class="mt-6 divide-y divide-line border-y border-line text-sm">
            <div
              v-for="fact in contactFacts"
              :key="fact"
              class="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3"
            >
              <dt class="text-muted">{{ t(`contact.facts.${fact}.label`) }}</dt>
              <!-- auto-phrase: in Japanese a value that wraps breaks between phrases, not inside a word. -->
              <dd class="auto-phrase">{{ t(`contact.facts.${fact}.value`) }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
