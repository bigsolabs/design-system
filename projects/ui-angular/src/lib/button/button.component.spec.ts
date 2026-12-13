import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BigsoButtonComponent } from './button.component';

describe('BigsoButtonComponent', () => {
  it('defaults to a primary, non-loading button action', () => {
    const component = new BigsoButtonComponent();
    expect(component.variant).toBe('primary');
    expect(component.type).toBe('button');
    expect(component.disabled).toBe(false);
    expect(component.loading).toBe(false);
  });

  it('supports destructive actions with theme-aware semantic tokens', () => {
    const component = new BigsoButtonComponent();
    component.variant = 'destructive';
    expect(component.variant).toBe('destructive');
    const css = readFileSync(new URL('./button.component.css', import.meta.url), 'utf8');
    expect(css).toContain('var(--color-feedback-error-surface)');
    expect(css).toContain('var(--color-feedback-error-text)');
    expect(css).toContain('var(--color-feedback-error-surface) 94%');
  });

  it('accepts supported variants and exposes loading state', () => {
    const component = new BigsoButtonComponent();
    component.variant = 'secondary';
    component.loading = true;
    expect(component.variant).toBe('secondary');
    expect(component.loading).toBe(true);
  });
});

// Compatibilidad de tamaños y variantes al reutilizar Helm Luma.
describe('BigsoButton Luma mapping', () => {
  it('keeps legacy sizes and adds canonical aliases', () => {
    const button = new BigsoButtonComponent();
    for (const size of ['medium', 'md'] as const) { button.size = size; expect(button.helmSize).toBe('default'); }
    for (const size of ['large', 'lg'] as const) { button.size = size; expect(button.helmSize).toBe('lg'); }
    button.size = 'sm'; expect(button.helmSize).toBe('sm');
    button.variant = 'primary'; expect(button.helmVariant).toBe('default');
    button.variant = 'destructive'; expect(button.helmVariant).toBe('destructive');
  });
});
