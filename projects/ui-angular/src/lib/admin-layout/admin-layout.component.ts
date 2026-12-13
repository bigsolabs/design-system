import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBookOpen, lucideBox, lucideChevronDown, lucideCircleHelp, lucideColumns2, lucideLayers, lucideLayoutDashboard, lucidePanelLeft } from '@ng-icons/lucide';
import { HlmCollapsibleImports } from '../spartan/collapsible/index';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '../spartan/sidebar/index';

const navigationIcons = { lucideBookOpen, lucideBox, lucideCircleHelp, lucideColumns2, lucideLayers, lucideLayoutDashboard, lucidePanelLeft };
const fullSidebarConfig = provideHlmSidebarConfig({ sidebarCookieName: 'bigso_admin_sidebar', sidebarWidthIcon: '4rem', closeMobileSidebarOnMenuButtonClick: true });

export interface BigsoAdminNavLink {
  readonly label: string;
  readonly route: string;
  readonly exact?: boolean;
  readonly icon?: keyof typeof navigationIcons;
}

export interface BigsoAdminNavGroup {
  readonly label: string;
  readonly links: readonly BigsoAdminNavLink[];
  readonly collapsible?: boolean;
  readonly expanded?: boolean;
}

@Component({
  selector: 'bigso-admin-layout, bigso-application-shell',
  imports: [HlmSidebarImports, HlmCollapsibleImports, NgIcon, NgTemplateOutlet, RouterLink, RouterLinkActive],
  providers: [
    HlmSidebarService,
    provideIcons({ ...navigationIcons, lucideChevronDown }),
    fullSidebarConfig,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div hlmSidebarWrapper class="motion-reduce:[&_[data-slot=sidebar-gap]]:transition-none">
      <hlm-sidebar collapsible="icon" [srOnlySheetTitle]="sheetTitle()"
        srOnlySheetDescription="Enlaces a las secciones del panel"
        sidebarContainerClass="motion-reduce:transition-none border-sidebar-border/70 shadow-sm"
        (focusin)="onSidebarFocusIn()" (focusout)="onSidebarFocusOut($event)">
        <div hlmSidebarHeader class="mb-2 px-4 pb-5 pt-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:pb-2"><ng-content select="[bigsoAdminBrand]" /></div>
        <nav hlmSidebarContent [attr.aria-label]="navigationLabel()">
          @for (group of navigation(); track group.label; let groupIndex = $index) {
            @if (groupIndex > 0) { <div class="mx-4 border-t border-sidebar-border/70" aria-hidden="true"></div> }
            <ng-template #links>
              <div hlmSidebarGroupContent>
                <ul hlmSidebarMenu>
                  @for (link of group.links; track link.label) {
                    <li hlmSidebarMenuItem>
                      <a hlmSidebarMenuButton class="min-h-11 min-w-11 motion-reduce:transition-none data-[active=true]:font-semibold data-[active=true]:text-sidebar-primary data-[active=true]:shadow-none group-data-[collapsible=icon]:!min-h-0 group-data-[collapsible=icon]:!min-w-0 group-data-[collapsible=icon]:mx-auto" [routerLink]="link.route" [queryParamsHandling]="'preserve'"
                        [routerLinkActiveOptions]="{ exact: link.exact ?? true }"
                        routerLinkActive #active="routerLinkActive"
                        ariaCurrentWhenActive="page" [isActive]="active.isActive" (click)="onNavigationClick($event)">
                        @if (link.icon) { <ng-icon [name]="link.icon" class="text-sidebar-muted transition-colors group-data-[active=true]/menu-button:text-sidebar-primary" aria-hidden="true" /> }
                        <span class="group-data-[collapsible=icon]:hidden">{{ link.label }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </div>
            </ng-template>
            @if (group.collapsible) {
              <div hlmSidebarGroup hlmCollapsible [expanded]="group.expanded ?? true" class="group/nav-group">
                <button type="button" hlmSidebarGroupLabel hlmCollapsibleTrigger class="min-h-11 w-full justify-between text-xs font-semibold uppercase tracking-[.12em] text-sidebar-muted hover:text-sidebar-foreground focus-visible:ring-2 motion-reduce:transition-none group-data-[collapsible=icon]:hidden">
                  {{ group.label }}
                  <ng-icon name="lucideChevronDown" aria-hidden="true" class="group-data-[state=closed]/nav-group:-rotate-90" />
                </button>
                <div hlmCollapsibleContent><ng-container [ngTemplateOutlet]="links" /></div>
              </div>
            } @else {
              <div hlmSidebarGroup>
                <div hlmSidebarGroupLabel class="text-xs font-semibold uppercase tracking-[.12em] text-sidebar-muted motion-reduce:transition-none group-data-[collapsible=icon]:hidden">{{ group.label }}</div>
                <ng-container [ngTemplateOutlet]="links" />
              </div>
            }
          }
        </nav>
        <div hlmSidebarFooter class="border-t border-sidebar-border/70 px-2 pt-3 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:pt-2">
          <ul hlmSidebarMenu><li hlmSidebarMenuItem><button type="button" hlmSidebarMenuButton class="min-h-11 group-data-[collapsible=icon]:!min-h-0 group-data-[collapsible=icon]:mx-auto" tooltip="Centro de ayuda" aria-label="Centro de ayuda" (click)="helpRequested.emit()"><ng-icon name="lucideCircleHelp" aria-hidden="true" /><span class="group-data-[collapsible=icon]:hidden">Centro de ayuda</span></button></li></ul>
          <ng-content select="[bigsoAdminFooter]" />
        </div>
      </hlm-sidebar>
      <div class="min-w-0 flex-1 bg-background">
        <header class="sticky top-0 z-10 flex flex-wrap items-center gap-2 border-b border-border bg-background px-4 py-2 md:px-6">
          <button #trigger hlmSidebarTrigger type="button" class="size-11 shrink-0" srOnlyText="Mostrar u ocultar navegación"
            [attr.aria-expanded]="sidebar.isMobile() ? sidebar.openMobile() : sidebar.open()"></button>
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <ng-content select="[bigsoAdminHeader]" />
          </div>
        </header>
        <ng-template #content><ng-content /></ng-template>
        @if (contentIncludesMain()) {
          <div class="mx-auto w-full max-w-screen-2xl p-4 md:p-6"><ng-container [ngTemplateOutlet]="content" /></div>
        } @else {
          <main class="mx-auto w-full max-w-screen-2xl p-4 md:p-6" tabindex="-1"><ng-container [ngTemplateOutlet]="content" /></main>
        }
      </div>
    </div>
  `,
})
export class BigsoAdminLayoutComponent {
  protected readonly sidebar = inject(HlmSidebarService);
  private lastInput: 'pointer' | 'keyboard' = 'pointer';
  private transientExpansion = false;
  private pointerWithinSidebar = false;
  private pointerWithinMenu = false;
  private keyboardWithinSidebar = false;
  readonly navigation = input.required<readonly BigsoAdminNavGroup[]>();
  readonly navigationLabel = input('Navegación principal');
  readonly sheetTitle = input('Navegación');
  readonly contentIncludesMain = input(false);
  readonly mobileNavigation = output<void>();
  readonly helpRequested = output<void>();

  @HostListener('document:keydown')
  protected noteKeyboardInput(): void { this.lastInput = 'keyboard'; }

  @HostListener('document:pointerdown')
  protected notePointerInput(): void {
    this.lastInput = 'pointer';
    this.keyboardWithinSidebar = false;
  }

  @HostListener('document:pointerover', ['$event'])
  protected onDocumentPointerOver(event: PointerEvent): void {
    if (event.pointerType === 'touch') return;
    const target = event.target instanceof Element ? event.target : null;
    this.pointerWithinSidebar = !!target?.closest('[data-slot="sidebar"]');
    this.pointerWithinMenu = !!target?.closest('[data-slot="dropdown-menu"], [data-slot="dropdown-menu-sub"]');
    if (this.pointerWithinSidebar) this.expandTemporarily();
    else this.collapseTemporaryWhenIdle();
  }

  @HostListener('document:pointerout', ['$event'])
  protected onDocumentPointerOut(event: PointerEvent): void {
    if (event.relatedTarget !== null) return;
    this.pointerWithinSidebar = false;
    this.pointerWithinMenu = false;
    this.collapseTemporaryWhenIdle();
  }

  @HostListener('document:focusin', ['$event'])
  protected onDocumentFocusIn(event: FocusEvent): void {
    if (!this.keyboardWithinSidebar || this.isSidebarOrMenu(event.target)) return;
    this.keyboardWithinSidebar = false;
    this.collapseTemporaryWhenIdle();
  }

  protected onSidebarFocusIn(): void {
    if (this.lastInput !== 'keyboard' || this.sidebar.isMobile()) return;
    this.keyboardWithinSidebar = true;
    this.expandTemporarily();
  }

  protected onSidebarFocusOut(event: FocusEvent): void {
    if (this.isSidebarOrMenu(event.relatedTarget)) return;
    this.keyboardWithinSidebar = false;
    this.collapseTemporaryWhenIdle();
  }

  private isSidebarOrMenu(target: EventTarget | null): boolean {
    const element = target instanceof Element ? target : null;
    return !!element?.closest('[data-slot="sidebar"], [data-slot="dropdown-menu"], [data-slot="dropdown-menu-sub"]');
  }

  private expandTemporarily(): void {
    if (this.sidebar.isMobile() || this.sidebar.open()) return;
    this.transientExpansion = true;
    this.sidebar.setOpenTemporarily(true);
  }

  private collapseTemporaryWhenIdle(): void {
    if (!this.transientExpansion || this.pointerWithinSidebar || this.pointerWithinMenu || this.keyboardWithinSidebar) return;
    this.transientExpansion = false;
    this.sidebar.setOpenTemporarily(false);
  }

  protected onNavigationClick(event: MouseEvent): void {
    if (this.sidebar.isMobile() && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      this.mobileNavigation.emit();
    }
  }
}
