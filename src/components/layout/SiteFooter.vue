
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/10 bg-slate-950">
    <div class="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">

      <div>
        <p class="text-lg font-bold">
          EscApe Labs<span class="text-sky-400">.</span>
        </p>

        <p class="mt-2 text-sm text-slate-400">
          {{ t('footer.tagline') }}
        </p>
      </div>

      <div class="text-sm text-slate-500">
        © {{ year }} EscApe Labs. {{ t('footer.copyright') }}
      </div>

    </div>
  </footer>
</template>
