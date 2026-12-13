export const contactEmail = 'escapelabs.team@gmail.com'

// The Products page stays in the code but is not published until a product has launched.
// Portfolio is likewise left out until verified projects are ready.
export const showProducts = false

export type PageKey = 'services' | 'about' | 'products'

// Pages besides the home page, in navigation order. Each is served at /<language>/<key>.
// The routes, the header and the footer are built from this list. The build writes a
// static copy of every page: when the list changes, update `pages` in vite.config.ts too.
export const pages: PageKey[] = ['services', 'about', ...(showProducts ? (['products'] as const) : [])]
