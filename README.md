# EscApe Labs website

Source for the EscApe Labs studio website, built to be served by GitHub Pages at
<https://esc-ape-labs.github.io>. The site is a single page in two languages:
Traditional Chinese (`/zh-TW`, the default) and English (`/en`).

Built with Vue 3, Vite, TypeScript, Vue Router, Vue I18n and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev      # dev server with hot reload at http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve the built site locally
```

When the dev server runs in WSL against files on a Windows drive, it polls for
changes so hot reload still works. `vite.config.ts` turns this on by itself.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/locales/` | All visible text, one JSON file per language. Keep the two files' keys in sync. |
| `src/config/site.ts` | Contact email, the order of page sections, and the switch that hides the Products section. |
| `src/pages/Home.vue` | The page itself, section by section. |
| `src/components/layout/` | Header and footer. |
| `src/style.css` | Colours, typeface and other design tokens. |
| `public/` | Images, fonts and icons, served as they are. |

## Build output

GitHub Pages only serves static files, so the build writes a real page for each
language (`dist/zh-TW/index.html`, `dist/en/index.html`), each with its own
title and description, plus `dist/404.html` so any other address still loads the
site. This is done by the `localized-pages` plugin in `vite.config.ts`.

Publishing is not automated: this repository has no deployment workflow yet.
