<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, Check, Copy, Mail } from '@lucide/vue'
import { contactEmail, sections, showProducts } from '../config/site'
import { observeSections } from '../composables/sections'

const { t, locale } = useI18n()

// The three parts of the headline map one-to-one onto the three core services.
const titleParts = ['build', 'deploy', 'operate']

const coreServices = [
  { key: 'backend', verb: 'build' },
  { key: 'cloud', verb: 'deploy' },
  { key: 'monitoring', verb: 'operate' },
]

const engagements = ['project', 'consulting', 'maintenance']

const contactFacts = ['location', 'response', 'languages']

const products = [
  { key: 'travel', nameLang: undefined },
  // The game's name is Chinese in both languages, so it is marked for screen readers.
  { key: 'chess', nameLang: 'zh-Hant' },
]

const brandParts = [
  { key: 'esc', label: 'Esc' },
  { key: 'ape', label: 'Ape' },
  { key: 'labs', label: 'Labs' },
]

const mailto = computed(
  () => `mailto:${contactEmail}?subject=${encodeURIComponent(t('contact.subject'))}`
)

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

let stopObserving: (() => void) | undefined

onMounted(() => {
  stopObserving = observeSections(sections)
})

onBeforeUnmount(() => {
  stopObserving?.()
  window.clearTimeout(copyTimer)
})
</script>

<template>
  <div>
    <!-- Hero banner -->
    <section>
      <div class="isolate mx-auto max-w-6xl bg-ground">
        <!-- Phones and upright tablets get a stacked composition (figures above, slogan below) so the slogan stays readable.
             The artwork sits on black, so it is screen-blended onto the page colour (the contrast boost first crushes its
             near-black noise, so no edge shows). -->
        <picture>
          <source
            media="(max-width: 639px), (max-width: 899px) and (orientation: portrait)"
            srcset="/images/banner-mobile.webp"
            width="1048"
            height="592"
          />
          <img
            src="/images/banner.webp"
            :alt="t('a11y.bannerAlt')"
            width="1672"
            height="475"
            class="block h-auto w-full mix-blend-screen contrast-[1.12]"
            fetchpriority="high"
          />
        </picture>
      </div>
    </section>

    <!-- Hero introduction -->
    <section class="px-4 pb-20 pt-10 sm:px-6 md:pb-28 md:pt-14">
      <div class="mx-auto max-w-6xl">
        <h1 class="text-3xl font-semibold leading-[1.15] tracking-tight min-[360px]:text-4xl sm:text-5xl lg:text-[3.5rem]">
          <span
            v-for="part in titleParts"
            :key="part"
            class="inline-block"
            :class="locale === 'en' ? 'mr-[0.22em]' : ''"
          >{{ t(`hero.title.${part}`) }}</span>
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {{ t('hero.description') }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#services"
            class="inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            {{ t('hero.cta') }}
            <ArrowDown :size="18" aria-hidden="true" />
          </a>

          <a
            :href="mailto"
            class="inline-flex min-h-12 items-center font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
          >
            {{ t('contact.cta') }}
          </a>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section id="services" class="scroll-mt-20 px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="py-20 md:py-28">
          <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
            {{ t('services.title') }}
          </h2>

          <p class="mt-4 max-w-2xl leading-relaxed text-muted">
            {{ t('services.description') }}
          </p>

          <!-- Core services: one joined panel, in the order of the headline -->
          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
            <article
              v-for="service in coreServices"
              :key="service.key"
              class="flex flex-col bg-surface p-6 md:p-8"
            >
              <p class="text-2xl font-semibold tracking-tight">
                {{ t(`services.verbs.${service.verb}`) }}
              </p>

              <h3 class="mt-6 text-lg font-semibold leading-snug">
                {{ t(`services.items.${service.key}.title`) }}
              </h3>

              <p class="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {{ t(`services.items.${service.key}.description`) }}
              </p>

              <dl class="mt-auto pt-8 text-sm">
                <dt class="text-muted">{{ t('services.toolsLabel') }}</dt>
                <dd class="mt-1 leading-relaxed">
                  {{ t(`services.items.${service.key}.tools`) }}
                </dd>
              </dl>
            </article>
          </div>

          <!-- Extension service: deliberately lighter than the core panel -->
          <article class="mt-6 grid gap-4 rounded-xl border border-dashed border-line p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] md:items-baseline md:gap-8 md:p-8">
            <div>
              <p class="text-sm text-muted">
                {{ t('services.extensionLabel') }}
              </p>

              <h3 class="mt-1 text-lg font-semibold leading-snug">
                {{ t('services.items.frontend.title') }}
              </h3>
            </div>

            <p class="text-[0.9375rem] leading-relaxed text-muted">
              {{ t('services.items.frontend.description') }}
            </p>

            <dl class="text-sm">
              <dt class="text-muted">{{ t('services.toolsLabel') }}</dt>
              <dd class="mt-1">{{ t('services.items.frontend.tools') }}</dd>
            </dl>
          </article>
        </div>
      </div>
    </section>

    <!-- Ways of working -->
    <section id="engagement" class="scroll-mt-20 px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="py-20 md:py-28">
          <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
            {{ t('engagement.title') }}
          </h2>

          <p class="mt-4 max-w-2xl leading-relaxed text-muted">
            {{ t('engagement.description') }}
          </p>

          <ul class="mt-12 divide-y divide-line border-y border-line">
            <li
              v-for="item in engagements"
              :key="item"
              class="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-baseline md:gap-8 md:py-8"
            >
              <h3 class="text-lg font-semibold leading-snug">
                {{ t(`engagement.items.${item}.title`) }}
              </h3>

              <p class="max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {{ t(`engagement.items.${item}.description`) }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Products -->
    <section v-if="showProducts" id="products" class="scroll-mt-20 px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="py-20 md:py-28">
          <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
            {{ t('products.title') }}
          </h2>

          <p class="mt-4 max-w-2xl leading-relaxed text-muted">
            {{ t('products.description') }}
          </p>

          <ul class="mt-12 divide-y divide-line border-y border-line">
            <li
              v-for="product in products"
              :key="product.key"
              class="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(8rem,auto)] md:items-baseline md:gap-8"
            >
              <div>
                <h3 class="text-lg font-semibold leading-snug" :lang="product.nameLang">
                  {{ t(`products.items.${product.key}.name`) }}
                </h3>

                <p class="mt-1 text-sm text-muted">
                  {{ t(`products.items.${product.key}.category`) + t(`products.items.${product.key}.note`) }}
                </p>
              </div>

              <p class="text-[0.9375rem] leading-relaxed text-muted">
                {{ t(`products.items.${product.key}.description`) }}
              </p>

              <p class="text-sm md:text-right">
                {{ t(`products.items.${product.key}.status`) }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="scroll-mt-20 px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="grid gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
              {{ t('about.title') }}
            </h2>

            <p class="mt-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              {{ t('about.lead') }}
            </p>

            <p class="mt-6 max-w-2xl leading-relaxed text-muted">
              {{ t('about.intro') }}
            </p>

            <p class="mt-4 max-w-2xl leading-relaxed text-muted">
              {{ t('about.background') }}
            </p>

            <p class="mt-4 max-w-2xl leading-relaxed text-muted">
              {{ t('about.focus') }}
            </p>
          </div>

          <div>
            <h3 class="text-sm text-muted">
              {{ t('about.nameTitle') }}
            </h3>

            <dl class="mt-6 space-y-8">
              <div
                v-for="part in brandParts"
                :key="part.key"
              >
                <dt class="text-xl font-semibold leading-none tracking-tight">
                  <!-- "Esc" is drawn as a keycap, like the logo. -->
                  <kbd
                    v-if="part.key === 'esc'"
                    class="inline-block rounded-md border-2 border-ink px-2.5 py-1 text-lg"
                  >{{ part.label }}</kbd>
                  <template v-else>{{ part.label }}</template>
                </dt>

                <dd class="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {{ t(`about.brand.${part.key}`) }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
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
                <dd>{{ t(`contact.facts.${fact}.value`) }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
