export const contactEmail = 'escapelabs.team@gmail.com'

// The Products section stays in the code but is not published until a product has launched.
// Portfolio is likewise left out until verified projects are ready.
export const showProducts = false

// Page sections in order; the header and footer navigation are built from this list.
export const sections = ['services', 'engagement', ...(showProducts ? ['products'] : []), 'about', 'contact']
