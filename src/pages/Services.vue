<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ContactSection from '../components/ContactSection.vue'
import HeadingText from '../components/HeadingText.vue'

const { t } = useI18n()

// In the order of the site headline: build, deploy, operate.
const coreServices = [
  { key: 'backend', verb: 'build' },
  { key: 'cloud', verb: 'deploy' },
  { key: 'monitoring', verb: 'operate' },
]

const engagements = ['project', 'consulting', 'maintenance']
</script>

<template>
  <div>
    <!-- Services -->
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl pb-20 pt-14 md:pb-28 md:pt-20">
        <h1 class="max-w-4xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          <HeadingText :text="t('services.title')" />
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {{ t('services.description') }}
        </p>

        <!-- Core services: one joined panel, in the order of the headline.
             On large screens the three cards share their four rows (subgrid), so headings, text and labels line up. -->
        <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
          <article
            v-for="service in coreServices"
            :key="service.key"
            class="flex flex-col bg-surface p-6 md:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
          >
            <p class="text-2xl font-semibold tracking-tight">
              {{ t(`services.verbs.${service.verb}`) }}
            </p>

            <h2 class="mt-6 text-lg font-semibold leading-snug">
              {{ t(`services.items.${service.key}.title`) }}
            </h2>

            <p class="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              {{ t(`services.items.${service.key}.description`) }}
            </p>

            <dl class="mt-auto pt-8 text-sm lg:mt-0">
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
            <h2 class="text-lg font-semibold leading-snug">
              {{ t('services.items.frontend.title') }}
            </h2>

            <p class="mt-1 text-sm text-muted">
              {{ t('services.extensionLabel') }}
            </p>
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

    <ContactSection />
  </div>
</template>
