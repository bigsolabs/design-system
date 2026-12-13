export function isInternalProductRoute(href: string, target: string): boolean {
  return href.startsWith('/') && !href.startsWith('//') && !target;
}
