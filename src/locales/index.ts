import { createI18n } from 'vue-i18n'

import zhTW from './zh-TW.json'
import en from './en.json'

/** The raw text of every language, for the few places that must not go through message formatting. */
export const messages = {
  'zh-TW': zhTW,
  en,
}

export type Locale = keyof typeof messages

export default createI18n({
  legacy: false,
  locale: 'zh-TW',
  fallbackLocale: 'en',
  messages,
})
