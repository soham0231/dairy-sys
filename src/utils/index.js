export function createPageUrl(page) {
  return page.toLowerCase() === 'dashboard' ? '/' : `/${page.toLowerCase()}`
}