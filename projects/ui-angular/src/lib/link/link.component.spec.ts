import { describe, expect, it } from 'vitest';
import { isInternalBigsoLink, shouldHandleBigsoLinkClick, resolveBigsoLinkHref } from './link.utils';

describe('BigsoLinkComponent routing policy', () => {
  it('uses SPA routing only for same-application absolute paths', () => {
    expect(isInternalBigsoLink('/portal/products', '', false)).toBe(true);
    expect(isInternalBigsoLink('https://bigso.cloud', '', false)).toBe(false);
    expect(isInternalBigsoLink('//bigso.cloud', '', false)).toBe(false);
    expect(isInternalBigsoLink('#tokens', '', false)).toBe(false);
  });

  it('preserves targeted links and downloads as native navigation', () => {
    expect(isInternalBigsoLink('/portal', '_blank', false)).toBe(false);
    expect(isInternalBigsoLink('/assets/guide.pdf', '', true)).toBe(false);
  });

  it('intercepts only an unmodified primary click with an internal route', () => {
    const event = { metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false, button: 0 } as MouseEvent;
    expect(shouldHandleBigsoLinkClick(event, true)).toBe(true);
    expect(shouldHandleBigsoLinkClick(event, false)).toBe(false);
  });

  it.each(['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const)('preserves a %s modified click', (modifier) => {
    const event = { metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false, button: 0, [modifier]: true } as MouseEvent;
    expect(shouldHandleBigsoLinkClick(event, true)).toBe(false);
  });

  it('preserves a click already handled elsewhere and non-primary clicks', () => {
    const handled = { metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: true, button: 0 } as MouseEvent;
    const middle = { metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false, button: 1 } as MouseEvent;
    expect(shouldHandleBigsoLinkClick(handled, true)).toBe(false);
    expect(shouldHandleBigsoLinkClick(middle, true)).toBe(false);
  });
});

describe('Native fragment resolution', () => {
  it('preserves path and query while replacing only the fragment', () => {
    expect(resolveBigsoLinkHref('#help', '/clients?state=active#old')).toBe('/clients?state=active#help');
    expect(resolveBigsoLinkHref('#help', '?demo=clients')).toBe('/?demo=clients#help');
    expect(resolveBigsoLinkHref('#help', '')).toBe('/#help');
  });
  it('does not rewrite external URLs or absolute product routes', () => {
    expect(resolveBigsoLinkHref('https://example.com/#help', '/clients')).toBe('https://example.com/#help');
    expect(resolveBigsoLinkHref('/portal?x=1', '/clients')).toBe('/portal?x=1');
  });
});
