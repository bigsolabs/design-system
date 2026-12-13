import { effect, Component, ElementRef, HostListener, input, output, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export type BigsoSidebarIcon = 'home' | 'account' | 'organization' | 'team' | 'roles' | 'applications' | 'products' | 'billing';
export interface BigsoSidebarItem { label: string; route: string; icon: BigsoSidebarIcon; section?: string; }

@Component({
  selector: 'bigso-sidebar', standalone: true, imports: [RouterLink, RouterLinkActive],
  template: `
    @if (open()) { <button class="sidebar-backdrop" type="button" aria-label="Cerrar menú" (click)="closeRequested.emit(true)" tabindex="-1"></button> }
    <aside #sidebar id="{{id()}}" class="sidebar" [class.sidebar-open]="open()"
      [attr.aria-label]="navigationLabel()" [attr.role]="open() ? 'dialog' : null" [attr.aria-modal]="open() ? 'true' : null">
      <div class="tenant-brand">
        <span class="tenant-avatar" aria-hidden="true">{{tenantInitials()}}</span>
        <div><strong>{{tenantName()}}</strong>@if (tenantRole()) { <small>{{tenantRole()}}</small> }</div>
      </div>
      <nav class="primary-nav" [attr.aria-label]="navigationLabel()">
        @for (item of items(); track item.label) {
          @if (item.section) { <p class="nav-label">{{item.section}}</p> }
          @if (item.route) {
            <a [routerLink]="item.route" routerLinkActive="active"
              [routerLinkActiveOptions]="item.route === '/' ? {exact: true} : {exact: false}"
              [ariaCurrentWhenActive]="'page'" (click)="closeRequested.emit(false)">
              <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path [attr.d]="iconPath[item.icon]"/></svg>{{item.label}}
            </a>
          }
        }
      </nav>
      @if (footerLabel() || footerBrand()) { <div class="sidebar-foot"><small>{{footerLabel()}}</small><strong>{{footerBrand()}}</strong></div> }
    </aside>
  `,
  styleUrl: './sidebar.component.css',
})
export class BigsoSidebarComponent {
  readonly id = input('bigso-sidebar');
  readonly open = input(false);
  readonly tenantInitials = input('T');
  readonly tenantName = input('');
  readonly tenantRole = input('');
  readonly navigationLabel = input('Navegación principal');
  readonly items = input.required<BigsoSidebarItem[]>();
  readonly footerLabel = input('');
  readonly footerBrand = input('');
  readonly closeRequested = output<boolean>();
  private readonly sidebar = viewChild<ElementRef<HTMLElement>>('sidebar');
  readonly iconPath: Record<BigsoSidebarIcon, string> = {
    home: 'm3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    account: 'M4 21a8 8 0 0 1 16 0M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    organization: 'M4 21V5l8-3 8 3v16M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h6',
    team: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    roles: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
    applications: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    products: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
    billing: 'M2 5h20v14H2zM2 10h20',
  };
  constructor() { effect(() => { if (this.open()) setTimeout(() => { if (this.open()) this.focusFirstLink(); }, 0); }); }
  focusFirstLink() { this.sidebar()?.nativeElement.querySelector<HTMLElement>('a[href]')?.focus(); }
  @HostListener('transitionend', ['$event']) onDrawerTransitionEnd(event: TransitionEvent) { if (this.open() && event.target === this.sidebar()?.nativeElement && event.propertyName === 'transform') this.focusFirstLink(); }
  @HostListener('document:keydown.escape') onEscape() { if (this.open()) this.closeRequested.emit(true); }
  @HostListener('document:keydown', ['$event']) onDrawerKeydown(event: KeyboardEvent) {
    if (!this.open() || event.key !== 'Tab') return;
    const element = this.sidebar()?.nativeElement;
    const items = Array.from(element?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])') || []);
    if (!element || !items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !element.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !element.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  }
}
