export const contactEmail = 'escapelabs.team@gmail.com'

// The Products page stays in the code but is not published until a product has launched.
// Portfolio is likewise left out until verified projects are ready.
export const showProducts = false

// Turns the Japanese version on or off without deleting it. When changing this, also add
// 'ja' to (or remove it from) `locales` in vite.config.ts, so the build writes the matching pages.
export const showJapanese = true

export type LocaleKey = 'zh-TW' | 'en' | 'ja'

export const defaultLocale: LocaleKey = 'zh-TW'

// The languages of the site, in the order the language control lists them.
// Each is served under /<language>. The routes and the header are built from this list.
export const locales: LocaleKey[] = ['zh-TW', 'en', ...(showJapanese ? (['ja'] as const) : [])]

// Each language named in itself, with a short form for the header.
export const localeNames: Record<LocaleKey, { name: string; short: string }> = {
  'zh-TW': { name: '繁體中文', short: '繁中' },
  en: { name: 'English', short: 'EN' },
  ja: { name: '日本語', short: '日本語' },
}

export type PageKey = 'services' | 'about' | 'products'

// Pages besides the home page, in navigation order. Each is served at /<language>/<key>.
// The routes, the header and the footer are built from this list. The build writes a
// static copy of every page: when the list changes, update `pages` in vite.config.ts too.
export const pages: PageKey[] = ['services', 'about', ...(showProducts ? (['products'] as const) : [])]
