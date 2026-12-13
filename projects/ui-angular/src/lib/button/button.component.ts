import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { HlmButton } from '../spartan/button/index';
import { HlmSpinner } from '../spartan/spinner/index';

export type BigsoButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type BigsoButtonSize = 'medium' | 'large' | 'sm' | 'md' | 'lg';

@Component({
  selector: 'bigso-button',
  standalone: true,
  imports: [HlmButton, HlmSpinner],
  template: `
    <button
      hlmBtn [variant]="helmVariant" [size]="helmSize"
      class="button min-h-11 min-w-11 motion-reduce:transition-none [--destructive:var(--color-feedback-error-text)]"
      [class.w-full]="fullWidth"
      [class.button--primary]="variant === 'primary'"
      [class.button--secondary]="variant === 'secondary'"
      [class.button--ghost]="variant === 'ghost'"
      [class.button--destructive]="variant === 'destructive'"
      [class.button--large]="size === 'large'"
      [class.button--loading]="loading"
      [attr.type]="type"
      [attr.aria-busy]="loading ? 'true' : null"
      [attr.aria-label]="ariaLabel || null"
      [attr.aria-expanded]="ariaExpanded === null ? null : ariaExpanded"
      [attr.aria-controls]="ariaControls || null"
      [attr.autofocus]="autoFocus ? '' : null"
      [disabled]="disabled || loading">
      @if (loading) { <hlm-spinner aria-hidden="true" /> }
      <span class="button__content"><ng-content /></span>
      <span class="button__end"><ng-content select="[bigsoButtonEndIcon]" /></span>
    </button>
  `,
  styles: ':host { display: inline-flex; } :host(.button-host--full-width) { display: flex; width: 100%; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoButtonComponent {
  @HostBinding('class.button-host--full-width')
  @Input() fullWidth = false;
  @Input() variant: BigsoButtonVariant = 'primary';
  @Input() size: BigsoButtonSize = 'medium';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() ariaLabel = '';
  @Input() ariaExpanded: boolean | null = null;
  @Input() ariaControls = '';
  @Input() autoFocus = false;

  get helmVariant(): 'default' | 'secondary' | 'ghost' | 'destructive' { return this.variant === 'primary' ? 'default' : this.variant; }
  get helmSize(): 'default' | 'sm' | 'lg' { return this.size === 'sm' ? 'sm' : this.size === 'large' || this.size === 'lg' ? 'lg' : 'default'; }
}
