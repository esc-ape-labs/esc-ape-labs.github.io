<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BrandLine from '../components/BrandLine.vue'
import ContactSection from '../components/ContactSection.vue'
import HeadingText from '../components/HeadingText.vue'

const { t } = useI18n()

const brandParts = [
  { key: 'esc', label: 'Esc' },
  { key: 'ape', label: 'Ape' },
  { key: 'labs', label: 'Labs' },
]
</script>

<template>
  <div>
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl pb-20 pt-14 md:pb-28 md:pt-20">
        <h1 class="max-w-4xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          <HeadingText :text="t('about.title')" />
        </h1>

        <BrandLine class="mt-10 md:mt-14" />

        <div class="mt-10 grid gap-14 md:mt-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <p class="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              <HeadingText :text="t('about.lead')" />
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

          <!-- A small top padding puts this heading on the first line of the lead paragraph beside it. -->
          <div class="lg:pt-1">
            <h2 class="text-2xl font-semibold tracking-tight">
              {{ t('about.nameTitle') }}
            </h2>

            <dl class="mt-8 space-y-8">
              <div
                v-for="part in brandParts"
                :key="part.key"
              >
                <dt class="text-lg font-semibold leading-none tracking-tight">
                  <!-- "Esc" is drawn as a keycap, like the logo. -->
                  <kbd
                    v-if="part.key === 'esc'"
                    class="inline-block rounded-md border-2 border-ink px-2.5 py-1 text-base"
                  >{{ part.label }}</kbd>
                  <template v-else>{{ part.label }}</template>
                </dt>

                <dd class="mt-3 text-balance text-[0.9375rem] leading-relaxed text-muted">
                  {{ t(`about.brand.${part.key}`) }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
