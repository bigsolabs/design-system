import { describe, expect, it } from 'vitest';
import { isInternalProductRoute } from './product-link.utils';

describe('BigsoProductLinkComponent', () => {
  it('uses Angular routing only for same-application paths', () => {
    expect(isInternalProductRoute('/portal/products', '')).toBe(true);
  });

  it('preserves external destinations as native links', () => {
    expect(isInternalProductRoute('https://connect.bigso.cloud', '')).toBe(false);
  });

  it('does not treat protocol-relative or explicitly targeted links as internal', () => {
    expect(isInternalProductRoute('//connect.bigso.cloud', '')).toBe(false);
    expect(isInternalProductRoute('/portal/products', '_blank')).toBe(false);
  });
});
