import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideBuilding2, lucideChevronDown, lucideCircleHelp, lucideLogOut, lucidePanelsTopLeft, lucideSettings, lucideUserRound } from '@ng-icons/lucide';
import { HlmAvatarImports } from './spartan/avatar/index';
import { HlmButtonImports } from './spartan/button/index';
import { HlmDropdownMenuImports } from './spartan/dropdown-menu/index';

export interface BigsoProfileUser { name: string; email: string; initials: string; }
export interface BigsoTenantOption { id: string; name: string; role?: string; }
export interface BigsoActiveApplication { appId: string; name: string; logoUrl: string | null; }
export type BigsoLogoutScope = 'application' | 'global';

@Component({
  selector: 'bigso-profile-menu',
  standalone: true,
  imports: [HlmAvatarImports, HlmButtonImports, HlmDropdownMenuImports, NgIconComponent],
  providers: [provideIcons({ lucideBuilding2, lucideChevronDown, lucideCircleHelp, lucideLogOut, lucidePanelsTopLeft, lucideSettings, lucideUserRound })],
  templateUrl: './profile-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoProfileMenuComponent {
  @Input() id = 'bigso-profile-menu';
  @Input() compact = false;
  @Input() placement: 'bottom-end' | 'sidebar' = 'bottom-end';
  @Input({ required: true }) user!: BigsoProfileUser;
  @Input() tenants: BigsoTenantOption[] = [];
  @Input() currentTenantId = '';
  @Input() activeApplications: BigsoActiveApplication[] = [];
  @Input({ required: true }) currentApplicationName = '';
  private _pending = false;
  private _tenantSwitchPending = false;
  private interactionLocked = false;
  @Input() set pending(value: boolean) { this._pending = value; if (!value && !this._tenantSwitchPending) this.interactionLocked = false; }
  get pending(): boolean { return this._pending; }
  @Input() set tenantSwitchPending(value: boolean) { this._tenantSwitchPending = value; if (!value && !this._pending) this.interactionLocked = false; }
  get tenantSwitchPending(): boolean { return this._tenantSwitchPending; }
  @Output() tenantSelected = new EventEmitter<string>();
  @Output() profileRequested = new EventEmitter<void>();
  @Output() settingsRequested = new EventEmitter<void>();
  @Output() helpRequested = new EventEmitter<void>();
  @Output() logoutRequested = new EventEmitter<BigsoLogoutScope>();

  open = false;
  get triggerAriaLabel(): string { return `${this.open ? 'Cerrar' : 'Abrir'} menú de perfil de ${this.user.name}, ${this.user.initials}`; }
  get currentTenant(): BigsoTenantOption | undefined { return this.tenants.find((tenant) => tenant.id === this.currentTenantId); }
  get busy(): boolean { return this.pending || this.tenantSwitchPending || this.interactionLocked; }

  setMenuOpen(open: boolean): void { this.open = open; }
  selectTenant(tenantId: string): void {
    if (!this.busy && tenantId !== this.currentTenantId) {
      this.interactionLocked = true;
      this.tenantSelected.emit(tenantId);
    }
  }
  requestAction(action: EventEmitter<void>): void {
    if (!this.busy) action.emit();
  }
  requestLogout(scope: BigsoLogoutScope): void {
    if (!this.busy) {
      this.interactionLocked = true;
      this.logoutRequested.emit(scope);
    }
  }
}
