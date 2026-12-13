type BigsoLinkClickEvent = Pick<MouseEvent, 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'defaultPrevented' | 'button'>;

export function isInternalBigsoLink(href: string, target: string, download: boolean): boolean {
  return href.startsWith('/') && !href.startsWith('//') && !target && !download;
}

export function shouldHandleBigsoLinkClick(event: BigsoLinkClickEvent, hasInternalRoute: boolean): boolean {
  const modifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  return hasInternalRoute && !event.defaultPrevented && event.button === 0 && !modifiedClick;
}

/** Native fragments retain the current path/query even when Angular has a root base href. */
export function resolveBigsoLinkHref(href: string, currentPath: string): string {
  if (!href.startsWith('#')) return href;
  const base = currentPath.split('#')[0];
  return (base.startsWith('/') ? base : '/' + base) + href;
}
