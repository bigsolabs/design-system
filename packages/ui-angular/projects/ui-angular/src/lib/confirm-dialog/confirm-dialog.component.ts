import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { BigsoButtonComponent } from '../button/button.component';

export type BigsoConfirmDialogTone = 'default' | 'destructive';

@Component({
  selector: 'bigso-confirm-dialog',
  standalone: true,
  imports: [BigsoButtonComponent],
  template: `
    <dialog #dialog class="dialog" [attr.aria-labelledby]="dialogId + '-title'" [attr.aria-describedby]="dialogId + '-message'" (cancel)="onNativeCancel()">
      <section class="dialog__surface">
        <h2 class="dialog__title" [id]="dialogId + '-title'">{{ title }}</h2>
        <p class="dialog__message" [id]="dialogId + '-message'">{{ message }}</p>
        <div class="dialog__actions">
          <bigso-button variant="secondary" [autoFocus]="true" (click)="cancel()">{{ cancelLabel }}</bigso-button>
          <bigso-button [variant]="tone === 'destructive' ? 'destructive' : 'primary'" (click)="confirmed.emit()">{{ confirmLabel }}</bigso-button>
        </div>
      </section>
    </dialog>
  `,
  styleUrl: './confirm-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoConfirmDialogComponent implements AfterViewInit, OnChanges {
  @ViewChild('dialog', { static: true }) private dialogRef!: ElementRef<HTMLDialogElement>;

  @Input() open = false;
  @Input({ required: true }) dialogId!: string;
  @Input() title = '';
  @Input() message = '';
  @Input() confirmLabel = 'Confirmar';
  @Input() cancelLabel = 'Cancelar';
  @Input() tone: BigsoConfirmDialogTone = 'default';

  @Output() openChange = new EventEmitter<boolean>();
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  private viewReady = false;

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.syncOpenState();
  }

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.viewReady) this.syncOpenState();
  }

  cancel(): void {
    this.cancelled.emit();
    this.openChange.emit(false);
    this.closeNativeDialog();
  }

  onNativeCancel(): void {
    this.cancelled.emit();
    this.openChange.emit(false);
  }

  private syncOpenState(): void {
    const dialog = this.dialogRef.nativeElement;
    if (this.open && !dialog.open) dialog.showModal();
    else if (!this.open && dialog.open) dialog.close();
  }

  private closeNativeDialog(): void {
    const dialog = this.dialogRef.nativeElement;
    if (dialog.open) dialog.close();
  }
}
