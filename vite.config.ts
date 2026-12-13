import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// The published languages. Keep in step with `locales` in src/config/site.ts:
// Japanese ('ja') is listed here only while `showJapanese` is on there.
const locales = ['zh-TW', 'en', 'ja']
const defaultLocale = 'zh-TW'

// How link previews name each language.
const ogLocales: Record<string, string> = { 'zh-TW': 'zh_TW', en: 'en', ja: 'ja_JP' }

// The pages of the site: '' is the home page, the others are served at /<language>/<page>.
// Keep in step with `pages` in src/config/site.ts.
const pages = ['', 'services', 'about']

// Where the site is published. Link previews need full addresses; index.html repeats it.
const siteUrl = 'https://esc-ape-labs.github.io'

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
}

/** Replaces the content of one <meta> tag, found by its name or property. */
function setMeta(html: string, key: string, content: string) {
  return html.replace(
    new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*"`),
    (_, start: string) => `${start}${escapeHtml(content)}"`
  )
}

/**
 * GitHub Pages only serves static files, so the Vue Router history routes need
 * real files behind them. After the build this writes:
 * - `<locale>/index.html` and `<locale>/<page>/index.html` for each language and
 *   page, with that language's lang and that page's title, description, address
 *   and link-preview image, so direct visits, refreshes and link previews work;
 * - `index.html` and `404.html` as the default language's home page, so the root
 *   address previews correctly and any other path still boots the app, which
 *   redirects it.
 */
function localizedPages(): Plugin {
  let root = ''
  let outDir = ''

  return {
    name: 'localized-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')

      const localize = (locale: string, page: string) => {
        const messages = JSON.parse(
          readFileSync(resolve(root, `src/locales/${locale}.json`), 'utf8')
        )
        const { title, description } = messages.meta[page || 'home']

        let html = template
          .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
          .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)

        html = setMeta(html, 'description', description)
        html = setMeta(html, 'og:title', title)
        html = setMeta(html, 'og:description', description)
        html = setMeta(html, 'og:locale', ogLocales[locale] ?? locale)
        html = setMeta(html, 'og:url', `${siteUrl}/${locale}/${page ? `${page}/` : ''}`)
        html = setMeta(html, 'og:image', `${siteUrl}/images/share-${locale}.png`)
        html = setMeta(html, 'og:image:alt', messages.meta.shareImageAlt)

        return html
      }

      for (const locale of locales) {
        for (const page of pages) {
          mkdirSync(resolve(outDir, locale, page), { recursive: true })
          writeFileSync(resolve(outDir, locale, page, 'index.html'), localize(locale, page))
        }
      }

      // The root address and unknown paths end up on the default language's home page.
      const fallback = localize(defaultLocale, '')
      writeFileSync(resolve(outDir, 'index.html'), fallback)
      writeFileSync(resolve(outDir, '404.html'), fallback)
    },
  }
}

// The dev server runs in WSL while the files live on a Windows drive (/mnt/d), where
// file-change events do not reach Linux. Polling is what makes hot reload work there.
const inWsl = Boolean(process.env.WSL_DISTRO_NAME)

export default defineConfig({
  plugins: [vue(), tailwindcss(), localizedPages()],
  base: '/',
  server: {
    host: true,
    watch: inWsl ? { usePolling: true, interval: 300 } : undefined,
  },
})
