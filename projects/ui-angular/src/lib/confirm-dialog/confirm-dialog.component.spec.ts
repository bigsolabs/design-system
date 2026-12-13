import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { BigsoConfirmDialogComponent } from './confirm-dialog.component';

describe('BigsoConfirmDialogComponent', () => {
  it('defaults to a closed, non-destructive confirmation with explicit actions', () => {
    const component = new BigsoConfirmDialogComponent();
    expect(component.open).toBe(false);
    expect(component.tone).toBe('default');
    expect(component.confirmLabel).toBe('Confirmar');
    expect(component.cancelLabel).toBe('Cancelar');
  });
});
