<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight } from '@lucide/vue'
import ContactSection from '../components/ContactSection.vue'
import HeadingText from '../components/HeadingText.vue'
import { useMailto } from '../composables/contact'
import { useHeroSnap } from '../composables/heroSnap'

// The home page carries basic information only; the detail is on the Services and About pages.
const { t, locale } = useI18n()
const mailto = useMailto()

// The headline's two parts. Each is kept on one line; a narrow screen puts them on two.
const headline = ['first', 'second']

// The three steps of the services preview.
const steps = ['build', 'deploy', 'operate']

// The motto's three phrases, each kept unbroken: split after a comma or a full stop, in any of the site's languages.
const mottoParts = computed(() => (t('home.about.motto').match(/[^，。.]+[，。.]?/g) ?? []).map((part) => part.trim()))

// The first scroll down from the first screen lands on the services preview, lined up under the header.
const servicesPreview = ref<HTMLElement | null>(null)
useHeroSnap(servicesPreview)
</script>

<template>
  <div>
    <!-- First screen: on large screens it fills the viewport under the header. -->
    <div class="lg:flex lg:min-h-[calc(100svh-4.3125rem)] lg:flex-col lg:justify-center">
      <!-- Hero banner -->
      <section class="lg:overflow-x-clip lg:px-6">
        <div class="mx-auto max-w-6xl">
          <!-- Phones and upright tablets get a stacked composition (figures above, slogan below) so the slogan stays readable.
               The artwork sits on black, so it is screen-blended onto the page colour (the contrast boost first crushes its
               near-black noise, so no edge shows).
               The artwork has empty margins left and right of its line. On large screens the box is made that much wider
               than the text column, so the line starts and ends exactly on the column's edges. -->
          <div class="isolate bg-ground lg:-ml-[5.95%] lg:w-[108.14%]">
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
        </div>
      </section>

      <!-- Hero introduction -->
      <section class="px-4 pb-16 pt-10 sm:px-6 md:pb-20 md:pt-12">
        <div class="mx-auto max-w-6xl">
          <h1 class="text-3xl font-semibold leading-[1.15] tracking-tight min-[360px]:text-4xl sm:text-5xl lg:text-[3.5rem]">
            <span
              v-for="part in headline"
              :key="part"
              class="inline-block"
              :class="locale === 'en' ? 'mr-[0.22em]' : ''"
            >{{ t(`hero.title.${part}`) }}</span>
          </h1>

          <p class="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            {{ t('hero.description') }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <RouterLink
              :to="`/${locale}/services`"
              class="inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {{ t('hero.cta') }}
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>

            <a
              :href="mailto"
              class="inline-flex min-h-12 items-center font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
            >
              {{ t('contact.cta') }}
            </a>
          </div>
        </div>
      </section>
    </div>

    <!-- Services preview: the banner's timeline carries on as build, deploy, operate. -->
    <section ref="servicesPreview" class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl py-20 md:py-28">
        <h2 class="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
          <HeadingText :text="t('home.services.title')" />
        </h2>

        <!-- A line with a node per step, drawn like the banner's own line (same weight, same node size) so it reads as
             that line carrying on. It runs down the side on phones and across the top from md up. -->
        <ol class="mt-12 grid md:mt-16 md:grid-cols-3">
          <li
            v-for="step in steps"
            :key="step"
            class="relative border-l-2 border-ink pb-10 pl-6 before:absolute before:-left-px before:top-2.5 before:size-3 before:-translate-x-1/2 before:rounded-full before:bg-accent last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-10 md:pt-9 md:before:-top-px md:before:left-0 md:before:-translate-y-1/2 md:before:translate-x-0"
          >
            <h3 class="text-2xl font-semibold tracking-tight">
              {{ t(`services.verbs.${step}`) }}
            </h3>

            <p class="mt-3 max-w-sm leading-relaxed text-muted">
              {{ t(`home.services.items.${step}`) }}
            </p>
          </li>
        </ol>

        <RouterLink
          :to="`/${locale}/services`"
          class="mt-12 inline-flex min-h-12 items-center gap-2 font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
        >
          {{ t('home.services.link') }}
          <ArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>

    <!-- About preview -->
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="grid gap-6 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <!-- The motto is the main text of this block, so the section's heading is set smaller than it. -->
          <h2 class="text-xl font-semibold tracking-tight md:text-2xl lg:pt-1">
            {{ t('home.about.title') }}
          </h2>

          <div>
            <h3 class="text-2xl font-semibold leading-[1.35] tracking-tight md:text-3xl md:leading-[1.3]">
              <span
                v-for="part in mottoParts"
                :key="part"
                class="inline-block"
                :class="locale === 'en' ? 'mr-[0.22em]' : ''"
              >{{ part }}</span>
            </h3>

            <p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {{ t('home.about.body') }}
            </p>

            <RouterLink
              :to="`/${locale}/about`"
              class="mt-8 inline-flex min-h-12 items-center gap-2 font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
            >
              {{ t('home.about.link') }}
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
