/**
 * Prefixes a public asset path with the app's base URL, so the same build
 * works at the domain root and under a GitHub Pages project subpath.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
