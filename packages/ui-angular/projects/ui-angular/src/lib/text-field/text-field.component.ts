import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

export type BigsoTextFieldType = 'text' | 'email' | 'tel' | 'url' | 'search' | 'password' | 'number' | 'date';

@Component({
  selector: 'bigso-text-field',
  standalone: true,
  host: { '[attr.id]': 'null' },
  template: `
    <div class="field">
      <label [for]="id" [class.visually-hidden]="visuallyHiddenLabel">
        {{ label }}@if (required) { <span aria-hidden="true">*</span> }
      </label>
      <input
        [id]="id"
        [attr.name]="name || id"
        [type]="type"
        [value]="value"
        [attr.autocomplete]="autocomplete || null"
        [attr.placeholder]="placeholder || null"
        [attr.min]="min"
        [attr.max]="max"
        [attr.step]="step"
        [attr.aria-describedby]="describedBy || null"
        [attr.aria-invalid]="error ? 'true' : null"
        [disabled]="disabled"
        [readOnly]="readOnly"
        [required]="required"
        (input)="onInput($event)"
        (blur)="blurred.emit()" />
      @if (hint) { <span class="hint" [id]="hintId">{{ hint }}</span> }
      @if (error) { <span class="error" [id]="errorId" role="alert">{{ error }}</span> }
    </div>
  `,
  styleUrl: './text-field.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoTextFieldComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) label!: string;
  @Input() value = '';
  @Input() name = '';
  @Input() type: BigsoTextFieldType = 'text';
  @Input() autocomplete = '';
  @Input() placeholder = '';
  @Input() min: number | string | null = null;
  @Input() max: number | string | null = null;
  @Input() step: number | string | null = null;
  @Input() hint = '';
  @Input() error = '';
  @Input() disabled = false;
  @Input() readOnly = false;
  @Input() required = false;
  @Input() visuallyHiddenLabel = false;
  @Output() valueChange = new EventEmitter<string>();
  @Output() blurred = new EventEmitter<void>();

  get hintId(): string { return `${this.id}-hint`; }
  get errorId(): string { return `${this.id}-error`; }
  get describedBy(): string { return [this.hint && this.hintId, this.error && this.errorId].filter(Boolean).join(' '); }
  onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.value = nextValue;
    this.valueChange.emit(nextValue);
  }
}
