import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

export interface BigsoSelectOption { value: string; label: string; disabled?: boolean; }

@Component({
  selector: 'bigso-select',
  standalone: true,
  host: { '[attr.id]': 'null' },
  template: `
    <div class="field">
      <label [for]="id" [class.visually-hidden]="visuallyHiddenLabel">{{ label }}@if (required) { <span aria-hidden="true">*</span> }</label>
      <select [id]="id" [attr.name]="name || id" [attr.aria-describedby]="describedBy || null" [attr.aria-invalid]="error ? 'true' : null" [disabled]="disabled" [required]="required" (change)="onChange($event)" (blur)="blurred.emit()">
        @if (placeholder) { <option value="" [selected]="!value" [disabled]="required">{{ placeholder }}</option> }
        @for (option of options; track option.value) { <option [value]="option.value" [selected]="option.value === value" [disabled]="option.disabled || false">{{ option.label }}</option> }
      </select>
      @if (hint) { <span class="hint" [id]="hintId">{{ hint }}</span> }
      @if (error) { <span class="error" [id]="errorId" role="alert">{{ error }}</span> }
    </div>
  `,
  styleUrl: './select.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoSelectComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) label!: string;
  @Input() options: BigsoSelectOption[] = [];
  @Input() value = '';
  @Input() name = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() error = '';
  @Input() disabled = false;
  @Input() required = false;
  @Input() visuallyHiddenLabel = false;
  @Output() valueChange = new EventEmitter<string>();
  @Output() blurred = new EventEmitter<void>();

  get hintId(): string { return `${this.id}-hint`; }
  get errorId(): string { return `${this.id}-error`; }
  get describedBy(): string { return [this.hint && this.hintId, this.error && this.errorId].filter(Boolean).join(' '); }
  onChange(event: Event): void { this.valueChange.emit((event.target as HTMLSelectElement).value); }
}
