import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { BigsoIconTileComponent } from './icon-tile.component';

describe('BigsoIconTileComponent', () => {
  it('accepts both supported size inputs', () => {
    const component = new BigsoIconTileComponent();
    expect(component.size).toBe('medium');
    component.size = 'small';
    expect(component.size).toBe('small');
  });
});
