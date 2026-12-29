<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowRight } from '@lucide/vue'
import ContactSection from '../components/ContactSection.vue'
import HeadingText from '../components/HeadingText.vue'
import { useHeroSnap } from '../composables/heroSnap'
import { scrollToSection } from '../composables/sections'

// The home page carries basic information only; the detail is on the Services and About pages.
const { t, locale } = useI18n()
const route = useRoute()

// The quote link goes to the contact block at the foot of the page, where the mail button, the
// address to copy and the reply time are together. A bare mail link does nothing for a visitor
// with no mail program set up.
const contactLink = computed(() => ({ path: route.path, hash: '#contact' }))

// The router ignores a link to the address the visitor is already at, so a second click is scrolled here.
function goToContact() {
  if (route.hash === '#contact') {
    scrollToSection('contact')
  }
}

// The headline's two parts. Each is kept on one line; a narrow screen puts them on two.
const headline = ['first', 'second']

// The two kinds of ideas, in the order they are shown; swap them here. An idea with a page
// of its own gets a link to it. The studio's own products have none until one has launched.
const ideas: { key: string; page?: string }[] = [
  { key: 'clients', page: 'services' },
  { key: 'own' },
]

// The motto's three phrases, each kept unbroken: split after a comma or a full stop, in any of the site's languages.
const mottoParts = computed(() => (t('home.about.motto').match(/[^，。.]+[，。.]?/g) ?? []).map((part) => part.trim()))

// The first scroll down from the first screen lands on the two kinds of ideas, lined up under the header.
const ideasSection = ref<HTMLElement | null>(null)
useHeroSnap(ideasSection)
</script>

<template>
  <div>
    <!-- First screen: it fills the viewport under the header at every size, so nothing of the next
         section shows before the visitor scrolls. On a screen too short for it, it simply runs longer. -->
    <div class="flex min-h-[calc(100svh-4.3125rem)] flex-col justify-center 2xl:pb-[8svh]">
      <!-- Hero banner -->
      <section class="banner-frame">
        <div class="mx-auto max-w-6xl">
          <!-- Phones and upright tablets get a stacked composition (figures above, slogan below) so the slogan stays readable.
               How the artwork is blended into the page, and how wide its box is at each size, is in src/style.css
               (.banner-art, .banner-frame); the media query below must match the ones there. -->
          <div class="banner-art">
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
                class="block h-auto w-full"
                fetchpriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      <!-- Hero introduction -->
      <section class="px-4 pb-16 pt-10 sm:px-6 md:pb-20 md:pt-12">
        <div class="@container mx-auto max-w-6xl">
          <!-- The second part of the Japanese headline is ten characters long: on phones it is sized to the column so it stays on one line. -->
          <h1
            class="font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.5rem] 2xl:text-[4rem]"
            :class="locale === 'ja' ? 'text-[min(2.25rem,9.8cqw)]' : 'text-3xl min-[360px]:text-4xl'"
          >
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
              class="inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover active:translate-y-px"
            >
              {{ t('hero.cta') }}
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>

            <RouterLink
              :to="contactLink"
              class="inline-flex min-h-12 items-center font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
              @click="goToContact"
            >
              {{ t('contact.cta') }}
            </RouterLink>
          </div>
        </div>
      </section>
    </div>

    <!-- Two kinds of ideas, side by side and split by a line, like the two halves of the heading
         above them; on phones they stack. -->
    <section ref="ideasSection" class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl pb-16 pt-20 md:pb-24 md:pt-28">
        <h2 class="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          <HeadingText :text="t('home.ideas.title')" />
        </h2>

        <div class="mt-10 grid md:mt-14 md:grid-cols-2">
          <div
            v-for="(idea, index) in ideas"
            :key="idea.key"
            class="border-t border-line pt-8 md:border-t-0 md:py-2"
            :class="index === 0 ? 'pb-8 md:pr-12' : 'md:border-l md:pl-12'"
          >
            <h3 class="text-2xl font-semibold tracking-tight">
              <HeadingText :text="t(`home.ideas.${idea.key}.title`)" />
            </h3>

            <p class="mt-4 max-w-md text-lg leading-relaxed text-muted">
              {{ t(`home.ideas.${idea.key}.body`) }}
            </p>

            <RouterLink
              v-if="idea.page"
              :to="`/${locale}/${idea.page}`"
              class="mt-4 inline-flex min-h-12 items-center gap-2 font-semibold text-ink underline decoration-accent-bright decoration-2 underline-offset-8 transition-colors hover:text-accent-bright"
            >
              {{ t(`home.ideas.${idea.key}.link`) }}
              <ArrowRight :size="18" class="shrink-0" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- About preview -->
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="grid gap-6 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <!-- The motto is the main text of this block, so the section's heading is set smaller than it and
               stands beside it. Where there is no room beside it, it would be a small label stacked on a
               heading, so it is kept for screen readers only. -->
          <h2 class="sr-only text-xl font-semibold tracking-tight md:text-2xl lg:not-sr-only lg:pt-1">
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
