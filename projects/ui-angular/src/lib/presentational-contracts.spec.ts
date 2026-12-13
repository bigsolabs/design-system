import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const styles = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Bigso presentational component source contracts', () => {
  it('Badge uses semantic theme tokens for its surface and text', () => {
    const css = styles('./badge/badge.component.css');
    expect(css).toContain('var(--color-badge-default-surface)');
    expect(css).toContain('var(--color-badge-default-text)');
    expect(css).not.toContain('border-radius');
  });

  it('Panel and Card use semantic surfaces, borders, and responsive spacing', () => {
    const panel = styles('./panel/panel.component.css');
    const card = styles('./card/card.component.css');
    for (const css of [panel, card]) {
      expect(css).toContain('var(--color-surface)');
      expect(css).toContain('var(--color-border)');
      expect(css).toContain('var(--radius-');
    }
    expect(panel).toContain('@media (max-width: 640px)');
    expect(card).toContain('var(--space-6)');
  });

  it('EmptyState uses a semantic canvas and adapts its minimum height on mobile', () => {
    const css = styles('./empty-state/empty-state.component.css');
    expect(css).toContain('var(--color-surface-canvas)');
    expect(css).toContain('var(--color-body)');
    expect(css).toContain('@media (max-width: 640px)');
  });

  it('Status exposes polite and assertive live semantics for the matching tones', () => {
    const source = readFileSync(new URL('./status/status.component.ts', import.meta.url), 'utf8');
    const css = styles('./status/status.component.css');
    expect(source).toContain("tone === 'error' ? 'alert' : 'status'");
    expect(source).toContain("tone === 'error' ? 'assertive' : 'polite'");
    expect(css).toContain('var(--color-feedback-success-surface)');
    expect(css).toContain('var(--color-feedback-warning-surface)');
    expect(css).toContain('var(--color-feedback-error-surface)');
  });

  it('Notice exposes live semantics and semantic theme tokens for feedback tones', () => {
    const source = readFileSync(new URL('./notice/notice.component.ts', import.meta.url), 'utf8');
    const css = styles('./notice/notice.component.css');
    expect(source).toContain("tone === 'error' ? 'alert' : 'status'");
    expect(source).toContain("tone === 'error' ? 'assertive' : 'polite'");
    expect(css).toContain('var(--color-badge-brand-surface)');
    expect(css).toContain('var(--color-feedback-success-surface)');
    expect(css).toContain('var(--color-feedback-warning-surface)');
    expect(css).toContain('var(--color-feedback-error-surface)');
  });

  it('Disclosure keeps native details semantics, a 44px trigger, and visible themed focus', () => {
    const source = readFileSync(new URL('./disclosure/disclosure.component.ts', import.meta.url), 'utf8');
    const css = styles('./disclosure/disclosure.component.css');
    expect(source).toContain('<details>');
    expect(source).toContain('<summary>{{ summary }}</summary>');
    expect(css).toContain('min-block-size: 44px');
    expect(css).toContain('summary:focus-visible');
    expect(css).toContain('var(--color-brand-ring)');
    expect(css).toContain('var(--color-brand)');
  });

  it('Select options reflect the configured selected value after rendering', () => {
    const source = readFileSync(new URL('./select/select.component.ts', import.meta.url), 'utf8');
    expect(source).toContain('[selected]="option.value === value"');
    expect(source).toContain('[selected]="!value"');
  });


  it('Marketing CTA surface only projects content and uses approved semantic tokens', () => {
    const source = readFileSync(new URL('./marketing-cta-surface.component.ts', import.meta.url), 'utf8');
    expect(source).toContain("selector: 'bigso-marketing-cta-surface'");
    expect(source).toContain("template: '<ng-content />'");
    for (const token of ['surface', 'gradient-end', 'glow', 'foreground']) {
      expect(source).toContain(`--color-brand-marketing-cta-${token}`);
    }
    expect(source).toContain('@media (max-width: 700px)');
  });

  it('Primary links and header CTAs pair brand fills with the theme-aware action foreground', () => {
    const link = styles('./link/link.component.css');
    const header = styles('./site-header/site-header.component.css');
    expect(link).toContain('background: var(--color-brand); color: var(--color-brand-action-foreground)');
    expect(header).toContain('color: var(--color-brand-action-foreground)');
    expect(header).toContain('background: var(--color-brand-hover)');
  });

  it('Sidebar preserves touch-sized navigation, keyboard focus, and reduced motion', () => {
    const source = readFileSync(new URL('./sidebar/sidebar.component.ts', import.meta.url), 'utf8');
    const css = styles('./sidebar/sidebar.component.css');
    expect(source).toContain("@HostListener('document:keydown.escape')");
    expect(source).toContain("@HostListener('document:keydown', ['$event'])");
    expect(css).toContain('var(--color-sidebar-surface)');
    expect(css).toContain('var(--color-sidebar-foreground)');
    expect(css).toContain('var(--color-sidebar-muted)');
    expect(css).toContain('color: var(--color-brand-action-foreground); background: var(--color-brand)');
    expect(css).toContain('min-height: 44px');
    expect(css).toContain('.primary-nav a:focus-visible');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('TextField omits absent autocomplete and placeholder attributes', () => {
    const source = readFileSync(new URL('./text-field/text-field.component.ts', import.meta.url), 'utf8');
    const css = styles('./text-field/text-field.component.css');
    expect(source).toContain('[attr.autocomplete]="autocomplete || null"');
    expect(source).toContain('[attr.placeholder]="placeholder || null"');
    expect(css).toContain('@media (pointer: coarse)');
    expect(css).toContain('font-size: max(1rem, var(--component-input-default-typography-font-size))');
  });

  it('ConfirmDialog uses native modal semantics, safe initial focus, and theme tokens', () => {
    const source = readFileSync(new URL('./confirm-dialog/confirm-dialog.component.ts', import.meta.url), 'utf8');
    const css = styles('./confirm-dialog/confirm-dialog.component.css');
    expect(source).toContain('<dialog');
    expect(source).toContain('dialog.showModal()');
    expect(source).toContain('[attr.aria-labelledby]');
    expect(source).toContain('[attr.aria-describedby]');
    expect(source).toContain('@Input({ required: true }) dialogId!: string');
    expect(source).toContain('[autoFocus]="true"');
    expect(source).toContain("tone === 'destructive'");
    expect(source).not.toContain('aria-modal');
    expect(source).not.toContain('role="dialog"');
    expect(css).toContain('var(--color-surface)');
    expect(css).toContain('var(--color-ink)');
    expect(css).toContain('var(--color-body)');
    expect(css).toContain('var(--space-6)');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
