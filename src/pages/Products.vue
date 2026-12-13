<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ContactSection from '../components/ContactSection.vue'

// Not published yet: the route and the navigation item exist only when `showProducts`
// in src/config/site.ts is true.
const { t } = useI18n()

const products = [
  { key: 'travel', nameLang: undefined },
  // The game's name is Chinese in both languages, so it is marked for screen readers.
  { key: 'chess', nameLang: 'zh-Hant' },
]
</script>

<template>
  <div>
    <section class="px-4 sm:px-6">
      <div class="mx-auto max-w-6xl pb-20 pt-14 md:pb-28 md:pt-20">
        <h1 class="max-w-4xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          {{ t('products.title') }}
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {{ t('products.description') }}
        </p>

        <ul class="mt-12 divide-y divide-line border-y border-line">
          <li
            v-for="product in products"
            :key="product.key"
            class="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(8rem,auto)] md:items-baseline md:gap-8"
          >
            <div>
              <h2 class="text-lg font-semibold leading-snug" :lang="product.nameLang">
                {{ t(`products.items.${product.key}.name`) }}
              </h2>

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
    </section>

    <ContactSection />
  </div>
</template>
