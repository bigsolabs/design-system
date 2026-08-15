import '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';
import { BigsoProfileMenuComponent } from './profile-menu.component';

describe('BigsoProfileMenuComponent', () => {
  it('emits one allowed tenant without changing the current tenant optimistically', () => {
    const component = new BigsoProfileMenuComponent();
    component.currentTenantId = 'tenant-a';
    const emit = vi.spyOn(component.tenantSelected, 'emit');
    component.selectTenant('tenant-b');
    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith('tenant-b');
    expect(component.currentTenantId).toBe('tenant-a');
  });

  it('blocks tenant and logout interactions while the host is rotating the session', () => {
    const component = new BigsoProfileMenuComponent();
    component.tenantSwitchPending = true;
    const tenantEmit = vi.spyOn(component.tenantSelected, 'emit');
    const logoutEmit = vi.spyOn(component.logoutRequested, 'emit');
    component.selectTenant('tenant-b');
    component.requestLogout('global');
    expect(tenantEmit).not.toHaveBeenCalled();
    expect(logoutEmit).not.toHaveBeenCalled();
  });

  it('emits explicit application and global logout scopes', () => {
    const component = new BigsoProfileMenuComponent();
    const emit = vi.spyOn(component.logoutRequested, 'emit');
    component.requestLogout('application');
    component.pending = true;
    component.pending = false;
    component.requestLogout('global');
    expect(emit.mock.calls).toEqual([['application'], ['global']]);
  });

  it('blocks a second logout activation before the host pending input updates', () => {
    const component = new BigsoProfileMenuComponent();
    const emit = vi.spyOn(component.logoutRequested, 'emit');
    component.requestLogout('global');
    component.requestLogout('global');
    expect(emit).toHaveBeenCalledOnce();
  });
});
