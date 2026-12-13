import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { describe, expect, it, vi } from 'vitest';
import { BigsoProfileMenuComponent } from './profile-menu.component';

const createComponent = () => runInInjectionContext(Injector.create({ providers: [] }), () => new BigsoProfileMenuComponent());

describe('BigsoProfileMenuComponent', () => {
  it('includes visible avatar initials in the open and closed trigger name', () => {
    const component = createComponent();
    component.user = { name: 'Valeria Montes', email: 'valeria@example.test', initials: 'VM' };
    expect(component.triggerAriaLabel).toBe('Abrir menú de perfil de Valeria Montes, VM');
    component.open = true;
    expect(component.triggerAriaLabel).toBe('Cerrar menú de perfil de Valeria Montes, VM');
  });

  it('emits one allowed tenant without changing the current tenant optimistically', () => {
    const component = createComponent();
    component.currentTenantId = 'tenant-a';
    const emit = vi.spyOn(component.tenantSelected, 'emit');
    component.selectTenant('tenant-b');
    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith('tenant-b');
    expect(component.currentTenantId).toBe('tenant-a');
  });

  it('blocks tenant and logout interactions while the host is rotating the session', () => {
    const component = createComponent();
    component.tenantSwitchPending = true;
    const tenantEmit = vi.spyOn(component.tenantSelected, 'emit');
    const logoutEmit = vi.spyOn(component.logoutRequested, 'emit');
    component.selectTenant('tenant-b');
    component.requestLogout('global');
    expect(tenantEmit).not.toHaveBeenCalled();
    expect(logoutEmit).not.toHaveBeenCalled();
  });

  it('blocks profile, settings and help actions while an operation is pending', () => {
    const component = createComponent();
    component.pending = true;
    const profile = vi.spyOn(component.profileRequested, 'emit');
    const settings = vi.spyOn(component.settingsRequested, 'emit');
    const help = vi.spyOn(component.helpRequested, 'emit');
    component.requestAction(component.profileRequested);
    component.requestAction(component.settingsRequested);
    component.requestAction(component.helpRequested);
    expect(profile).not.toHaveBeenCalled();
    expect(settings).not.toHaveBeenCalled();
    expect(help).not.toHaveBeenCalled();
  });

  it('emits explicit application and global logout scopes', () => {
    const component = createComponent();
    const emit = vi.spyOn(component.logoutRequested, 'emit');
    component.requestLogout('application');
    component.pending = true;
    component.pending = false;
    component.requestLogout('global');
    expect(emit.mock.calls).toEqual([['application'], ['global']]);
  });

  it('blocks a second logout activation before the host pending input updates', () => {
    const component = createComponent();
    const emit = vi.spyOn(component.logoutRequested, 'emit');
    component.requestLogout('global');
    component.requestLogout('global');
    expect(emit).toHaveBeenCalledOnce();
  });
});
