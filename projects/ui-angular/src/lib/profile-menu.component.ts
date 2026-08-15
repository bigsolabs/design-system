import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
  heroArrowRightStartOnRectangle,
  heroBuildingOffice2,
  heroChevronDown,
  heroChevronRight,
  heroCog6Tooth,
  heroQuestionMarkCircle,
  heroUser,
  heroXMark,
} from '@ng-icons/heroicons/outline';

export interface BigsoProfileUser { name: string; email: string; initials: string; }
export interface BigsoTenantOption { id: string; name: string; role?: string; }
export interface BigsoActiveApplication { appId: string; name: string; logoUrl: string | null; }
export type BigsoLogoutScope = 'application' | 'global';

@Component({
  selector: 'bigso-profile-menu',
  standalone: true,
  imports: [NgIconComponent],
  providers: [provideIcons({ heroArrowRightStartOnRectangle, heroBuildingOffice2, heroChevronDown, heroChevronRight, heroCog6Tooth, heroQuestionMarkCircle, heroUser, heroXMark })],
  templateUrl: './profile-menu.component.html',
  styleUrl: './profile-menu.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoProfileMenuComponent {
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
  tenantsOpen = false;
  overflowOpen = false;

  get currentTenant(): BigsoTenantOption | undefined { return this.tenants.find((tenant) => tenant.id === this.currentTenantId); }
  get visibleApplications(): BigsoActiveApplication[] { return this.activeApplications.slice(0, 4); }
  get overflowApplications(): BigsoActiveApplication[] { return this.activeApplications.slice(4); }
  get busy(): boolean { return this.pending || this.tenantSwitchPending || this.interactionLocked; }

  toggle(event: Event): void { event.stopPropagation(); this.open = !this.open; this.tenantsOpen = false; this.overflowOpen = false; }
  toggleTenants(event: Event): void { event.stopPropagation(); if (this.tenants.length > 1 && !this.busy) this.tenantsOpen = !this.tenantsOpen; }
  selectTenant(tenantId: string): void { if (!this.busy && tenantId !== this.currentTenantId) { this.interactionLocked = true; this.tenantSelected.emit(tenantId); } this.tenantsOpen = false; }
  requestLogout(scope: BigsoLogoutScope): void { if (!this.busy) { this.interactionLocked = true; this.logoutRequested.emit(scope); } }
  close(): void { this.open = false; this.tenantsOpen = false; this.overflowOpen = false; }
  @HostListener('document:click') onOutsideClick(): void { this.close(); }
  @HostListener('document:keydown.escape') onEscape(): void { this.close(); }
}
