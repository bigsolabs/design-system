import { describe, expect, it, vi } from 'vitest';
import { BigsoCheckboxComponent } from './checkbox/checkbox.component';
import { BigsoSelectComponent } from './select/select.component';
import { BigsoTextFieldComponent } from './text-field/text-field.component';

describe('Bigso form controls', () => {
  it('associates text-field hints and errors with the native input', () => {
    const field = new BigsoTextFieldComponent();
    field.id = 'email';
    field.hint = 'Usa tu correo de trabajo';
    field.error = 'Correo inválido';
    expect(field.describedBy).toBe('email-hint email-error');
  });

  it('emits text-field values without owning the host model', () => {
    const field = new BigsoTextFieldComponent();
    const emit = vi.spyOn(field.valueChange, 'emit');
    field.onInput({ target: { value: 'carlos@example.com' } } as unknown as Event);
    expect(emit).toHaveBeenCalledWith('carlos@example.com');
    expect(field.value).toBe('carlos@example.com');
  });

  it('emits the native select value and maps configured options', () => {
    const select = new BigsoSelectComponent();
    select.options = [{ value: 'admin', label: 'Administrador' }];
    const emit = vi.spyOn(select.valueChange, 'emit');
    select.onChange({ target: { value: 'admin' } } as unknown as Event);
    expect(select.options[0].label).toBe('Administrador');
    expect(emit).toHaveBeenCalledWith('admin');
  });

  it('associates checkbox hints and errors with the native control', () => {
    const checkbox = new BigsoCheckboxComponent();
    checkbox.id = 'access-admin';
    checkbox.hint = 'Acceso a la administración';
    checkbox.error = 'Selecciona al menos una aplicación.';
    expect(checkbox.hintId).toBe('access-admin-hint');
    expect(checkbox.errorId).toBe('access-admin-error');
    expect(checkbox.describedBy).toBe('access-admin-hint access-admin-error');
    expect(checkbox.ariaInvalid).toBe('true');
  });

  it('emits checkbox changes and clears the mixed state on native interaction', () => {
    const checkbox = new BigsoCheckboxComponent();
    checkbox.id = 'access-admin';
    checkbox.indeterminate = true;
    const checkedChange = vi.spyOn(checkbox.checkedChange, 'emit');
    const indeterminateChange = vi.spyOn(checkbox.indeterminateChange, 'emit');
    expect(checkbox.ariaChecked).toBe('mixed');
    checkbox.onChange({ target: { checked: true, indeterminate: false } } as unknown as Event);
    expect(checkedChange).toHaveBeenCalledWith(true);
    expect(indeterminateChange).toHaveBeenCalledWith(false);
    expect(checkbox.indeterminate).toBe(false);
    expect(checkbox.ariaChecked).toBeNull();
  });
});
