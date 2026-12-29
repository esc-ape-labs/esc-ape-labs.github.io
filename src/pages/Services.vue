<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BrandLine from '../components/BrandLine.vue'
import ContactSection from '../components/ContactSection.vue'
import HeadingText from '../components/HeadingText.vue'

const { t, locale } = useI18n()

// The headline's two parts. Each is kept on one line; a narrow screen puts them on two.
const headline = ['first', 'second']

// In the order the work is done: build, deploy, operate.
const coreServices = [
  { key: 'backend', verb: 'build' },
  { key: 'cloud', verb: 'deploy' },
  { key: 'monitoring', verb: 'operate' },
]

// The security update service, in the order the work is done.
const securitySteps = ['inventory', 'match', 'update']

const engagements = ['project', 'consulting', 'maintenance']
</script>

<template>
  <div>
    <!-- What a client gets, in one line -->
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl pt-14 md:pt-20">
        <h1 class="text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          <span
            v-for="part in headline"
            :key="part"
            class="inline-block"
            :class="locale === 'en' ? 'mr-[0.22em]' : ''"
          >{{ t(`services.hero.title.${part}`) }}</span>
        </h1>

        <p class="mt-6 max-w-3xl text-balance text-lg leading-relaxed text-muted">
          {{ t('services.hero.description') }}
        </p>

        <BrandLine class="mt-14 md:mt-20" />
      </div>
    </section>

    <!-- Services -->
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl py-20 md:py-28">
        <h2 class="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          <HeadingText :text="t('services.title')" />
        </h2>

        <p class="mt-4 max-w-2xl leading-relaxed text-muted">
          {{ t('services.description') }}
        </p>

        <!-- Core services: one joined panel, in the order the work is done.
             On large screens the three cards share their four rows (subgrid), so headings, text and labels line up. -->
        <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
          <article
            v-for="service in coreServices"
            :key="service.key"
            class="flex flex-col bg-surface p-6 md:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
          >
            <!-- One heading per card: the stage. The service's name under it is set as text, not as a second heading. -->
            <h3 class="text-2xl font-semibold tracking-tight">
              {{ t(`services.verbs.${service.verb}`) }}
            </h3>

            <p class="mt-6 text-lg leading-snug">
              {{ t(`services.items.${service.key}.title`) }}
            </p>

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

        <!-- Extension service: deliberately lighter than the core panel (an outline with no fill), on the
             same three columns, so its text starts where the cards' text does. -->
        <article class="mt-6 grid gap-4 rounded-xl border border-line p-6 md:p-8 lg:grid-cols-3 lg:items-baseline lg:gap-px lg:p-0">
          <div class="lg:p-8">
            <h3 class="text-lg font-semibold leading-snug">
              {{ t('services.items.frontend.title') }}
            </h3>

            <p class="mt-1 text-sm text-muted">
              {{ t('services.extensionLabel') }}
            </p>
          </div>

          <p class="text-[0.9375rem] leading-relaxed text-muted lg:p-8">
            {{ t('services.items.frontend.description') }}
          </p>

          <dl class="text-sm lg:p-8">
            <dt class="text-muted">{{ t('services.toolsLabel') }}</dt>
            <dd class="mt-1">{{ t('services.items.frontend.tools') }}</dd>
          </dl>
        </article>
      </div>
    </section>

    <!-- Security updates: a service of its own, which can also be part of ongoing maintenance (described next). -->
    <section id="security" class="scroll-mt-20 px-4 sm:px-6">
      <div class="mx-auto max-w-6xl">
        <div class="section-rule" aria-hidden="true" />

        <div class="py-20 md:py-28">
          <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
            {{ t('services.security.label') }}
          </h2>

          <!-- Left: the argument in one line, clearly smaller than the section's heading, then what we
               offer, at full strength. Right: why it matters, quieter, as on the rest of the site.
               On a narrow screen they come in that order. -->
          <div class="mt-8 grid gap-8 md:mt-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p class="text-balance text-xl leading-[1.5] md:text-2xl md:leading-[1.45]">
                <HeadingText :text="t('services.security.title')" />
              </p>

              <p class="mt-5 max-w-2xl leading-relaxed">
                {{ t('services.security.offer') }}
              </p>
            </div>

            <p class="max-w-2xl leading-relaxed text-muted lg:pt-1">
              {{ t('services.security.why') }}
            </p>
          </div>

          <ol class="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-3">
            <li
              v-for="(step, index) in securitySteps"
              :key="step"
              class="border-t border-line py-6 md:pb-0 md:pt-7"
            >
              <h3 class="flex items-baseline gap-3 text-lg font-semibold leading-snug">
                <span class="text-sm font-normal tabular-nums text-muted" aria-hidden="true">{{ index + 1 }}</span>
                {{ t(`services.security.steps.${step}.title`) }}
              </h3>

              <p class="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
                {{ t(`services.security.steps.${step}.description`) }}
              </p>
            </li>
          </ol>

          <!-- What the service does not cover. Part of the offer, so it is set as ordinary text, not as fine print.
               Set off by space, with no line of its own: under a line it read as a fourth step. -->
          <p class="mt-10 max-w-3xl text-balance text-[0.9375rem] leading-relaxed md:mt-14">
            {{ t('services.security.scope') }}
          </p>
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

          <ul class="mt-12 divide-y divide-line border-t border-line">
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

          <!-- The invitation to write comes last, straight above the contact block, so the section does not end on what is not offered. -->
          <p class="mt-10 max-w-2xl leading-relaxed md:mt-12">
            {{ t('engagement.description') }}
          </p>
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
