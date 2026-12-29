# EscApe Labs website

Source for the EscApe Labs studio website, built to be served by GitHub Pages at
<https://esc-ape-labs.github.io>. The site has a home page, a Services page and
an About page, each in three languages: Traditional Chinese (`/zh-TW`, the
default), English (`/en`) and Japanese (`/ja`). Pages are served at
`/<language>/<page>`, for example `/en/services`.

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
| `src/config/site.ts` | Contact email, the list of pages, and the switch that hides the Products page. |
| `src/pages/` | One file per page: `Home.vue`, `Services.vue`, `About.vue`, and `Products.vue` (not published yet). |
| `src/components/ContactSection.vue` | The contact block that closes every page. |
| `src/components/HeadingText.vue` | Wraps a heading's text so a Chinese heading only breaks between words, never inside one. Use it for headings and other large text. |
| `src/components/layout/` | Header and footer. |
| `src/composables/heroSnap.ts` | The home page's first-screen scroll: the first scroll down lands on the next section, lined up under the header. |
| `src/router/index.ts` | Routes for every page in every language, redirects, and the browser title of each page. |
| `src/style.css` | Colours, typeface and other design tokens. |
| `public/` | Images, fonts and icons, served as they are. |
| `tools/share-image.html` | Source of the link-preview images (`public/images/share-*.png`). How to render them is at the top of the file. |
| `tools/originals/` | The banner artwork as PNG. The site serves WebP copies from `public/images/`, made at quality 90 (for example `cwebp -q 90 banner.png -o banner.webp`). |
| `.github/workflows/deploy.yml` | Builds and publishes the site. |

## Build output

GitHub Pages only serves static files, so the build writes a real file for each
page in each language (`dist/zh-TW/index.html`, `dist/zh-TW/services/index.html`,
`dist/en/about/index.html`, and so on), each with its own title, description,
address and link-preview image. `dist/index.html` and `dist/404.html` are copies
of the Traditional Chinese home page, so the root address previews correctly and
any other address still loads the site. This is done by the `localized-pages`
plugin in `vite.config.ts`.

## Adding a page

1. Add the page component in `src/pages/` and end it with `<ContactSection />`.
2. Add its key to `PageKey` and `pages` in `src/config/site.ts`, and its
   component to `pageComponents` in `src/router/index.ts`. The header and footer
   pick it up from `pages`.
3. Add the same key to `pages` in `vite.config.ts`, so the build writes its
   static files.
4. In every language file, add `navigation.<key>` and `meta.<key>` (title and
   description).

The Products page is already prepared this way: set `showProducts` to `true` in
`src/config/site.ts` and add `'products'` to `pages` in `vite.config.ts`.

## Languages

The languages are listed in `locales` in `src/config/site.ts`; the routes and the
header's language control are built from that list. With two languages the
control switches between them; with three or more it becomes a short list
(`src/components/layout/LanguageMenu.vue`).

Japanese can be taken out of the site with one switch, without deleting it. When
it is off, its pages do not exist, its text is not in the build, and the
language control goes back to a two-way switch. To turn it off (or on again):

1. Set `showJapanese` in `src/config/site.ts`.
2. Remove `'ja'` from (or add it to) `locales` in `vite.config.ts`, so the build
   writes the matching static pages.

Japanese pages put Japanese system fonts ahead of the Chinese ones (see
`src/style.css`), so shared characters are drawn in their Japanese shapes.

## Light and dark

The pages are light; the header and footer are dark. One class decides this:
`class="theme-light"` on `<html>` in `index.html`. Remove the class and the whole
site is dark.

The colours for both are in `src/style.css`: the dark set in `@theme`, the light
set under `html.theme-light`. Anything that must stay dark on a light page
carries the `theme-dark` class (the header and footer do).

The home banner is one image, drawn in white on black. On light pages it is shown
in reverse by CSS (`.banner-art` in `src/style.css`), so there is no second file
to keep in step.

## Publishing

Every push to `main` is built and published to GitHub Pages by
`.github/workflows/deploy.yml`; it can also be started by hand from the Actions
tab. In the repository settings, Pages > Source has to be set to "GitHub
Actions".

The link-preview images are not built automatically. Render them again with
`tools/share-image.html`, once per language, when the headline, tagline or core
service titles change.
