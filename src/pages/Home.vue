<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
    <section class="max-w-3xl text-center">
      <p class="mb-6 text-sm tracking-[0.3em] text-slate-400 uppercase">
        {{ t('brand') }}
      </p>

      <h1 class="text-4xl md:text-6xl font-bold leading-tight">
        {{ t('hero.title') }}
      </h1>

      <p class="mt-8 text-lg text-slate-300">
        {{ t('hero.description') }}
      </p>

      <button class="mt-10 rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 hover:bg-slate-200">
        {{ t('hero.cta') }}
      </button>
    </section>
  </main>
</template>