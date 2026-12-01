/** Repo prefix for GitHub Pages (e.g. "/serendib-trails"). Empty when running locally. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Adds the base path to local files in /public ("/images/x.jpg"). Full URLs are left alone. */
export function withBasePath(src: string): string {
  if (!src.startsWith('/') || src.startsWith('//')) return src;
  if (BASE_PATH && src.startsWith(BASE_PATH + '/')) return src;
  return BASE_PATH + src;
}
