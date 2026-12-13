import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'bigso-checkbox',
  standalone: true,
  host: { '[attr.id]': 'null' },
  template: `<label class="checkbox" [class.checkbox--disabled]="disabled" [class.checkbox--error]="error"><input [id]="id" [attr.name]="name || id" [value]="value" type="checkbox" [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" [attr.aria-checked]="ariaChecked" [attr.aria-invalid]="ariaInvalid" [attr.aria-describedby]="describedBy || null" (change)="onChange($event)" (blur)="blurred.emit()"><span class="checkbox__box" aria-hidden="true"></span><span class="checkbox__label"><ng-content /></span></label>@if (hint) { <span class="hint" [id]="hintId">{{ hint }}</span> }@if (error) { <span class="error" [id]="errorId" role="alert">{{ error }}</span> }`,
  styleUrl: './checkbox.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoCheckboxComponent {
  @Input({ required: true }) id!: string;
  @Input() name = '';
  @Input() value = 'on';
  @Input() checked = false;
  @Input() indeterminate = false;
  @Input() disabled = false;
  @Input() hint = '';
  @Input() error = '';
  @Output() checkedChange = new EventEmitter<boolean>();
  @Output() indeterminateChange = new EventEmitter<boolean>();
  @Output() blurred = new EventEmitter<void>();
  get hintId(): string { return `${this.id}-hint`; }
  get errorId(): string { return `${this.id}-error`; }
  get describedBy(): string { return [this.hint && this.hintId, this.error && this.errorId].filter(Boolean).join(' '); }
  get ariaChecked(): 'mixed' | null { return this.indeterminate ? 'mixed' : null; }
  get ariaInvalid(): 'true' | null { return this.error ? 'true' : null; }
  onChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.checkedChange.emit(input.checked);
    if (this.indeterminate || input.indeterminate) {
      this.indeterminate = false;
      this.indeterminateChange.emit(false);
    }
  }
}
