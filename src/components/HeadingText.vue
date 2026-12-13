<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { splitPhrases } from '../composables/phrases'

// The text of a heading or other large text. In Chinese each word becomes an unbreakable
// unit, so text that wraps never breaks in the middle of a word. Japanese is left to the
// browser's phrase breaking (see .auto-phrase in style.css). Other languages pass through.
const props = defineProps<{ text: string }>()

const { locale } = useI18n()

const parts = computed(() =>
  locale.value === 'zh-TW' ? splitPhrases(props.text) : null
)
</script>

<template>
  <template v-if="parts">
    <span
      v-for="(part, index) in parts"
      :key="index"
      class="inline-block whitespace-pre"
    >{{ part }}</span>
  </template>
  <span
    v-else-if="locale === 'ja'"
    class="auto-phrase"
  >{{ text }}</span>
  <template v-else>{{ text }}</template>
</template>
