import { createI18n } from 'vue-i18n'
import { showJapanese, type LocaleKey } from '../config/site'

import zhTW from './zh-TW.json'
import en from './en.json'
import ja from './ja.json'

type Messages = typeof zhTW

const published: Record<string, Messages> = { 'zh-TW': zhTW, en }

/**
 * The raw text of every published language, for the few places that must not go through
 * message formatting. Japanese is left out of the build until it is published.
 */
export const messages: Record<string, Messages> = showJapanese ? { ...published, ja } : published

export type Locale = LocaleKey

export default createI18n({
  legacy: false,
  locale: 'zh-TW',
  fallbackLocale: 'en',
  messages,
})
