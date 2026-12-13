import { describe, expect, it } from 'vitest';
import { getBigsoSiteHeaderMobileNavLabel } from './site-header.utils';

describe('BigsoSiteHeaderComponent', () => {
  it('keeps the visible mobile menu label in its accessible name in both states', () => {
    expect(getBigsoSiteHeaderMobileNavLabel(false)).toBe('Menú, abrir navegación');
    expect(getBigsoSiteHeaderMobileNavLabel(true)).toBe('Menú, cerrar navegación');
  });
});
