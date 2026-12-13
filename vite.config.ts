import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const locales = ['zh-TW', 'en']

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
}

/**
 * GitHub Pages only serves static files, so the Vue Router history routes need
 * real files behind them. After the build this writes:
 * - `<locale>/index.html` for each language, with that language's lang, title
 *   and description, so direct visits, refreshes and link previews work;
 * - `404.html`, so any other path still boots the app, which redirects it.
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

      for (const locale of locales) {
        const messages = JSON.parse(
          readFileSync(resolve(root, `src/locales/${locale}.json`), 'utf8')
        )
        const title = escapeHtml(messages.meta.title)
        const description = escapeHtml(messages.meta.description)

        const html = template
          .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*"/,
            `$1${description}"`
          )
          .replace(
            /(<meta\s+property="og:title"\s+content=")[^"]*"/,
            `$1${title}"`
          )
          .replace(
            /(<meta\s+property="og:description"\s+content=")[^"]*"/,
            `$1${description}"`
          )
          .replace(
            /(<meta\s+property="og:locale"\s+content=")[^"]*"/,
            `$1${locale.replace('-', '_')}"`
          )

        mkdirSync(resolve(outDir, locale), { recursive: true })
        writeFileSync(resolve(outDir, locale, 'index.html'), html)
      }

      writeFileSync(resolve(outDir, '404.html'), template)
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
