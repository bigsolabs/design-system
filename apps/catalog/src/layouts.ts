import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBuilding2 } from '@ng-icons/lucide';
import { Router } from '@angular/router';
import {
  BigsoActivityFeedComponent, BigsoAdminLayoutComponent, BigsoAuthCardComponent, BigsoAuthenticationLayoutComponent, BigsoProfileMenuComponent, HlmCommandImports,
  BigsoBadgeComponent, BigsoChartPanelComponent, BigsoCtaSectionComponent, BigsoDashboardLayoutComponent,
  BigsoDetailSummaryComponent, BigsoDocumentationLayoutComponent, BigsoEntityDetailLayoutComponent,
  BigsoFilterBarComponent, BigsoMasterDetailLayoutComponent, BigsoMarketingLayoutComponent,
  BigsoMetricsComponent, BigsoSettingsLayoutComponent, BigsoStepFormComponent,
  BigsoWizardLayoutComponent, BigsoWorkspaceLayoutComponent, BigsoCollectionLayoutComponent, BigsoTableComponent, BigsoTextFieldComponent, BigsoCheckboxComponent, BigsoButtonComponent,
  BigsoMetric, BigsoDetailGroup, BigsoActivityItem, BigsoFilterDefinition, BigsoFilterModel, BigsoTableColumn, BigsoTableRow,
  BigsoFormStep,
} from '@bigso/ui';

@Component({
  selector: 'starter-admin',
  standalone: true,
  imports: [
    BigsoAdminLayoutComponent, BigsoProfileMenuComponent, HlmCommandImports, BigsoDashboardLayoutComponent, BigsoCollectionLayoutComponent,
    BigsoEntityDetailLayoutComponent, BigsoMasterDetailLayoutComponent, BigsoSettingsLayoutComponent,
    BigsoAuthCardComponent, BigsoAuthenticationLayoutComponent, BigsoWizardLayoutComponent, BigsoStepFormComponent,
    BigsoWorkspaceLayoutComponent, BigsoDocumentationLayoutComponent, BigsoMarketingLayoutComponent,
    BigsoMetricsComponent, BigsoChartPanelComponent, BigsoDetailSummaryComponent, BigsoTextFieldComponent, BigsoCheckboxComponent, BigsoButtonComponent, BigsoBadgeComponent,
    BigsoActivityFeedComponent, BigsoFilterBarComponent, BigsoCtaSectionComponent, BigsoTableComponent, NgIcon,
  ],
  providers: [provideIcons({ lucideBuilding2 })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    /* Conserva la categoría y descripción en el árbol accesible; evita duplicarlas visualmente junto al encabezado propio de cada composición. */
    #l02 > h2, #l03 > h2, #l04 > h2, #l05 > h2, #l06 > h2, #l07 > h2, #l08 > h2, #l09 > h2, #l10 > h2, #l11 > h2,
    #l02 > p, #l03 > p, #l04 > p, #l05 > p, #l06 > p, #l07 > p, #l08 > p, #l09 > p, #l10 > p, #l11 > p {
      position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden;
      clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
    }
  `],
  template: `
@if (isStandaloneLayout()) {
  <div class="min-h-dvh min-w-0 bg-background text-foreground">
    <header class="mx-auto flex w-full max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6"><a class="min-h-11 rounded-md border border-border px-3 py-2 text-sm" href="?demo=layouts">← Volver al directorio</a><span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Vista de demostración</span><bigso-button variant="secondary" (click)="toggleTheme()">Cambiar tema</bigso-button></header>
    @if (activeLayout() === 'l07') { <bigso-authentication-layout><div bigsoAuthBrand><span class="text-lg font-semibold">BIGSO</span><p class="text-sm text-muted-foreground">Accede al espacio de tu organización</p></div><div bigsoAuthForm><bigso-auth-card id="layout-auth" [headingLevel]="2" variant="sign-in" description="Usa tus credenciales corporativas" (submit)="announce('Solicitud de acceso de demostración')"><div class="grid gap-3"><bigso-text-field id="layout-auth-email" label="Correo" type="email" autocomplete="username" [required]="true" /><bigso-text-field id="layout-auth-password" label="Contraseña" type="password" autocomplete="current-password" [required]="true" /></div></bigso-auth-card></div><p bigsoAuthFooter class="text-sm text-muted-foreground">Acceso de demostración · El host define enlaces de recuperación y registro.</p></bigso-authentication-layout> }
    @if (activeLayout() === 'l10') { <bigso-documentation-layout><div bigsoDocumentationNavigation class="grid gap-2"><strong class="text-sm">Guía de componentes</strong><a href="#docs-overview" class="min-h-11 rounded-md bg-muted px-3 py-2">Introducción</a><a href="#docs-tokens" class="min-h-11 rounded-md px-3 py-2">Tokens</a><a href="#docs-accessibility" class="min-h-11 rounded-md px-3 py-2">Accesibilidad</a></div><div bigsoLayoutHeader><p class="text-sm text-muted-foreground">Guía · Fundamentos</p><h1 id="docs-overview" class="text-2xl font-semibold">Introducción</h1></div><div bigsoDocumentationContent><p>Este Layout define la estructura para documentación técnica y deja el contenido al consumidor.</p><section id="docs-tokens" class="grid gap-2"><h2 class="font-semibold">Tokens</h2><p class="text-sm text-muted-foreground">Los tokens semánticos mantienen la relación con el tema.</p></section><section id="docs-accessibility" class="grid gap-2"><h2 class="font-semibold">Accesibilidad</h2><p class="text-sm text-muted-foreground">El host provee encabezados únicos y enlaces con destinos claros.</p></section></div><div bigsoDocumentationPager><a href="#docs-tokens" class="min-h-11 rounded-md border border-border px-3 py-2">← Sección anterior</a><a href="#docs-accessibility" class="min-h-11 rounded-md border border-border px-3 py-2">Siguiente sección →</a></div></bigso-documentation-layout> }
    @if (activeLayout() === 'l11') { <bigso-marketing-layout><div bigsoMarketingHeader><a href="?demo=layouts&layout=l11" class="font-semibold">BIGSO</a><nav class="flex flex-wrap gap-3" aria-label="Secciones públicas"><a href="#marketing-product">Producto</a><a href="#marketing-company">Empresa</a></nav><button type="button" class="min-h-11 rounded-md border border-border px-3" (click)="announce('Solicitud de contacto emitida')">Contactar</button></div><div bigsoMarketingContent><bigso-cta-section id="marketing-product" title="Una plataforma para trabajar mejor" description="Conecta las herramientas y procesos de tu organización en un solo espacio." actionLabel="Conocer la plataforma" (action)="announce('CTA de ejemplo activada')" /><section id="marketing-company" class="grid gap-2"><h1 class="text-xl font-semibold">Diseñado para equipos</h1><p class="max-w-2xl text-muted-foreground">El contenido de marca, campañas y destinos se definen en el producto público.</p></section></div><div bigsoMarketingFooter class="flex flex-wrap justify-between gap-3 text-sm text-muted-foreground"><span>© BIGSO · Ejemplo local</span><a href="#marketing-product">Privacidad</a><a href="#marketing-company">Contacto</a></div></bigso-marketing-layout> }
    @if (message()) { <p role="status" aria-live="polite" class="mx-auto w-full max-w-screen-xl px-4 pb-6 text-sm">{{message()}}</p> }
  </div>
} @else {
<bigso-admin-layout [navigation]="navigation" (helpRequested)="announce('Centro de ayuda abierto')">
  <span bigsoAdminBrand class="relative flex w-full min-h-14 items-center gap-3 px-2 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
    <img src="./brand/bigso-wordmark-compact.svg" alt="BIGSO" class="h-9 w-auto max-w-full object-contain object-left group-data-[collapsible=icon]:hidden" />
    <img src="./brand/bigso-so.svg" alt="BIGSO" style="width:32px;height:32px;max-width:none;left:0;top:50%;transform:translateY(-50%)" class="hidden absolute object-contain group-data-[collapsible=icon]:!block" />
    <span class="truncate text-xs text-sidebar-muted group-data-[collapsible=icon]:hidden">{{sidebarVariant().subtitle}}</span>
  </span>
  <div bigsoAdminHeader class="flex flex-1 flex-wrap items-center justify-end gap-2">
    <button type="button" class="flex min-h-11 min-w-48 items-center justify-between gap-5 rounded-md border border-border bg-background px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label="Buscar páginas o acciones" (click)="openCommand()"><span>Buscar páginas o acciones…</span><kbd class="rounded border border-border px-1.5 py-0.5 text-xs">⌘ K</kbd></button>
    <bigso-button variant="secondary" (click)="toggleTheme()">Cambiar tema</bigso-button>
    @if (profilePlacement === 'header') { <bigso-profile-menu placement="bottom-end" [id]="'layout-profile-header-' + sidebarComposition" [user]="sidebarProfileUser()" [tenants]="profileTenants" [currentTenantId]="activeContextId()" [activeApplications]="profileApplications" currentApplicationName="Consola BIGSO" (profileRequested)="announce('Perfil de demostración abierto')" (settingsRequested)="announce('Configuración de perfil abierta')" (helpRequested)="announce('Centro de ayuda abierto')" (tenantSelected)="selectContext($event)" (logoutRequested)="announce('Solicitud de cierre de sesión: ' + $event)" /> }
    <hlm-command-dialog [state]="commandState()" title="Buscar o ejecutar" description="Navega a una sección o ejecuta una acción." (stateChange)="commandState.set($event)">
      <div hlmCommand>
        <hlm-command-input placeholder="Buscar páginas y acciones…" />
        <hlm-command-list>
          <div *hlmCommandEmptyState hlmCommandEmpty>No hay resultados.</div>
          <hlm-command-group>
            <hlm-command-group-label>Navegación</hlm-command-group-label>
            @for (item of commandItems; track item.route) { <button hlm-command-item [value]="item.label" (selected)="navigateCommand(item.route, item.label)">{{item.label}}</button> }
          </hlm-command-group>
          @if (profilePlacement === 'sidebar') {
            <hlm-command-separator />
            <hlm-command-group>
              <hlm-command-group-label>Cambiar organización o espacio</hlm-command-group-label>
              @for (tenant of profileTenants; track tenant.id) { <button hlm-command-item [value]="'Contexto ' + tenant.name" (selected)="selectContext(tenant.id)">{{tenant.name}}<span class="ml-auto text-xs text-muted-foreground">{{tenant.role}}</span></button> }
            </hlm-command-group>
          }
          <hlm-command-separator />
          <hlm-command-group>
            <hlm-command-group-label>Acciones</hlm-command-group-label>
            <button hlm-command-item value="Cambiar tema" (selected)="runThemeCommand()">Cambiar tema</button>
          </hlm-command-group>
        </hlm-command-list>
      </div>
    </hlm-command-dialog>
  </div>
  <div bigsoAdminFooter class="grid shrink-0 gap-2 px-2 py-2 group-data-[collapsible=icon]:justify-items-center group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:py-1">
    @if (profilePlacement === 'sidebar') {
      <button type="button" class="flex min-h-11 w-full items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/30 p-3 text-left hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-data-[collapsible=icon]:size-10 group-data-[collapsible=icon]:shrink-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0" [attr.title]="sidebarVariant().footerLabel + ': ' + activeContextName()" (click)="openCommand()"><ng-icon name="lucideBuilding2" class="size-4 shrink-0 text-sidebar-muted" aria-hidden="true" /><span class="grid min-w-0 gap-1 group-data-[collapsible=icon]:hidden"><strong class="truncate text-[11px] font-semibold uppercase tracking-wide text-sidebar-muted">{{sidebarVariant().footerLabel}} · CAMBIAR</strong><strong class="truncate text-sm">{{activeContextName()}}</strong><span class="truncate text-xs text-sidebar-muted">{{activeContextRole()}}</span></span></button>
      <div class="pt-1 group-data-[collapsible=icon]:pt-0"><bigso-profile-menu placement="sidebar" [id]="'layout-profile-' + sidebarComposition" [user]="sidebarProfileUser()" [tenants]="[]" [activeApplications]="profileApplications" currentApplicationName="Consola BIGSO" (profileRequested)="announce('Perfil de demostración abierto')" (settingsRequested)="announce('Configuración de perfil abierta')" (helpRequested)="announce('Centro de ayuda abierto')" (logoutRequested)="announce('Solicitud de cierre de sesión: ' + $event)" /></div>
    }
  </div>
  <div class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-8 p-4 md:p-6">
    <header class="grid gap-3">
      @if (!activeLayout()) {
        <p class="text-sm font-medium text-muted-foreground">BIGSO UI · Spartan Luma</p><p class="text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">CATÁLOGO</p><h1 class="text-3xl font-semibold">Layouts</h1><p class="max-w-3xl text-muted-foreground">Explora una composición por vez. El producto conserva rutas, datos, permisos y servicios; cada ejemplo usa contenido local.</p>
      } @else {
        <div class="flex flex-wrap items-center justify-between gap-3"><p class="text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">{{activeSection()?.id}} · {{activeSection()?.name}}</p><a class="min-h-11 w-fit rounded-md border border-border px-3 py-2 text-sm" href="?demo=layouts">← Volver al directorio</a></div>
      }
    </header>

    @if (!activeLayout()) {
      <section aria-labelledby="directory-shell-title" class="grid gap-3">
        <header class="grid gap-1"><h2 id="directory-shell-title" class="text-xl font-semibold">Composiciones del Application Shell</h2><p class="text-sm text-muted-foreground">Compara la arquitectura de navegación y la ubicación de las utilidades globales antes de abrir cada ejemplo.</p></header>
        <div class="grid gap-3 lg:grid-cols-3">
          @for (variant of shellVariants; track variant.id) {
            <article class="grid content-between gap-4 rounded-xl border border-border bg-card p-4">
              <div class="grid gap-3"><div><h3 class="font-semibold">{{variant.name}}</h3><p class="mt-1 text-sm text-muted-foreground">{{variant.description}}</p></div><ul class="flex flex-wrap gap-2" aria-label="Grupos de navegación">@for (group of variant.navigation; track group.label) {<li class="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{{group.label}}</li>}</ul><p class="text-sm"><strong>{{variant.footerLabel}}:</strong> {{variant.footerTitle}}</p></div>
              <a class="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" [href]="sidebarVariantUrl(variant.id)">Ver sidebar de {{variant.name}} <span aria-hidden="true">→</span></a>
            </article>
          }
          <article class="grid content-between gap-4 rounded-xl border border-border bg-card p-4"><div class="grid gap-3"><div><h3 class="font-semibold">Administración · cuenta en sidebar</h3><p class="mt-1 text-sm text-muted-foreground">Misma navegación de administración; menú de usuario anclado al pie del sidebar.</p></div><p class="text-sm text-muted-foreground">Header reservado para búsqueda, Command y controles globales.</p></div><a class="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" [href]="sidebarProfileUrl()">Ver cuenta en sidebar <span aria-hidden="true">→</span></a></article>
        </div>
      </section>
      <section aria-label="Directorio de composiciones" class="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        @for (item of sections; track item.id) {
          <a class="group grid min-h-48 content-between gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" [href]="layoutUrl(item.id)">
            <span class="grid gap-3"><span class="text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">{{item.id}}</span><strong class="text-lg leading-snug">{{item.name}}</strong><span class="text-sm text-muted-foreground">{{item.description}}</span></span>
            <span class="text-sm font-semibold text-primary">Abrir vista completa <span aria-hidden="true">→</span></span>
          </a>
        }
      </section>
    }

    <section id="l01" [hidden]="activeLayout() !== 'l01'" class="grid gap-5" [attr.aria-label]="activeSection()?.name"><div class="grid gap-3"><h2 class="text-2xl font-semibold">Application Shell</h2><p class="max-w-3xl text-sm text-muted-foreground">El sidebar pertenece al Application Shell y puede cambiar según la arquitectura de información del producto. Las páginas administrativas comparten el shell configurado por su host; aquí se comparan tres arquitecturas de navegación y dos ubicaciones posibles para el menú de usuario.</p>
        <nav class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Composiciones del shell">@for (variant of shellVariants; track variant.id) { <a class="grid min-h-32 content-start gap-2 rounded-xl border border-border bg-card p-4 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" [class.border-primary]="sidebarComposition === variant.id" [class.bg-primary/5]="sidebarComposition === variant.id" [attr.aria-current]="sidebarComposition === variant.id ? 'page' : null" [href]="sidebarVariantUrl(variant.id)"><strong>{{variant.name}}</strong><span class="text-sm text-muted-foreground">{{variant.description}}</span><span class="text-xs text-muted-foreground">Cuenta en {{profilePlacement}}</span></a> }<a class="grid min-h-32 content-start gap-2 rounded-xl border border-border bg-card p-4 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" [class.border-primary]="profilePlacement === 'sidebar'" [attr.aria-current]="profilePlacement === 'sidebar' ? 'page' : null" [href]="sidebarProfileUrl()"><strong>Cuenta al pie del sidebar</strong><span class="text-sm text-muted-foreground">Conserva la navegación de administración y mueve solo el menú de usuario.</span></a></nav>
      </div>
      <div class="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,.6fr)]"><article class="grid gap-4 rounded-xl border border-border bg-card p-5"><header><p class="text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">Composición activa</p><h2 class="mt-1 text-lg font-semibold">{{sidebarVariant().name}}</h2></header><ol class="grid gap-3 text-sm sm:grid-cols-2"><li class="rounded-lg bg-muted/50 p-3"><strong>Identidad</strong><p class="mt-1 text-muted-foreground">{{sidebarVariant().brand}} · {{sidebarVariant().subtitle}}</p></li><li class="rounded-lg bg-muted/50 p-3"><strong>Navegación</strong><p class="mt-1 text-muted-foreground">Grupos, iconos, secciones plegables y foco visible.</p></li><li class="rounded-lg bg-muted/50 p-3"><strong>Utilidades</strong><p class="mt-1 text-muted-foreground">Command para navegar y cambiar tema; atajo ⌘ K.</p></li><li class="rounded-lg bg-muted/50 p-3"><strong>Cuenta</strong><p class="mt-1 text-muted-foreground">Menú de usuario en {{profilePlacement}}; no se duplica entre header y sidebar.</p></li></ol></article><aside class="grid content-start gap-4 rounded-xl border border-border bg-card p-5"><h3 class="font-semibold">Estados del shell</h3><p class="text-sm text-muted-foreground">En móvil, el control del encabezado abre el drawer. Escape lo cierra y el foco permanece administrado por Spartan.</p><p class="rounded-lg bg-muted p-3 text-sm">Los roles del sidebar usan los colores del tema activo, con separadores y foco de los tokens Bigso.</p></aside></div>
      <article class="rounded-xl border border-border bg-card p-5"><h3 class="font-semibold">Área de aplicación</h3><p class="mt-2 text-sm text-muted-foreground">El shell reserva un único <code>main</code> y proyecta aquí la página del producto. El host conserva rutas, permisos, datos y acciones.</p></article>
    </section>

    <section id="l02" [hidden]="activeLayout() !== 'l02'" class="grid gap-3" aria-labelledby="title-l02"><h2 id="title-l02" class="text-2xl font-semibold">Dashboard</h2><p class="text-sm text-muted-foreground">Indicadores y reportes; reutiliza los Blocks de métricas y gráfica.</p>
      <bigso-dashboard-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Resumen operativo</h3><p class="text-sm text-muted-foreground">Actualizado hoy, 9:42 a. m.</p></div><div bigsoDashboardMetrics><bigso-metrics [metrics]="metrics" /></div><div bigsoDashboardReports><bigso-chart-panel title="Actividad semanal" description="Solicitudes recibidas por día" summary="Tendencia ascendente durante la semana."><div class="grid gap-3 rounded-xl border border-border bg-card p-4"><div class="flex flex-wrap items-center justify-between gap-3"><span class="text-sm font-medium">Solicitudes recibidas</span><span class="inline-flex items-center gap-2 text-xs text-muted-foreground"><span class="size-2 rounded-full bg-primary" aria-hidden="true"></span>Esta semana</span></div><svg class="h-48 w-full" viewBox="0 0 720 220" role="img" aria-labelledby="activity-chart-title activity-chart-description" preserveAspectRatio="none"><title id="activity-chart-title">Actividad diaria de solicitudes</title><desc id="activity-chart-description">La serie sube de 28 a 74 solicitudes entre lunes y domingo.</desc><g stroke="var(--border)" stroke-dasharray="4 6"><path d="M42 30H704"/><path d="M42 75H704"/><path d="M42 120H704"/><path d="M42 165H704"/></g><path d="M42 150 C88 142 104 128 152 135 S218 112 262 118 S330 83 372 97 S438 106 482 74 S550 70 592 59 S660 36 704 42 L704 184 L42 184 Z" fill="var(--color-brand-surface)"/><path d="M42 150 C88 142 104 128 152 135 S218 112 262 118 S330 83 372 97 S438 106 482 74 S550 70 592 59 S660 36 704 42" fill="none" stroke="var(--color-brand)" stroke-width="4" stroke-linecap="round"/><g fill="var(--color-brand)"><circle cx="42" cy="150" r="4"/><circle cx="152" cy="135" r="4"/><circle cx="262" cy="118" r="4"/><circle cx="372" cy="97" r="4"/><circle cx="482" cy="74" r="4"/><circle cx="592" cy="59" r="4"/><circle cx="704" cy="42" r="4"/></g></svg><div class="flex justify-between px-2 text-xs text-muted-foreground" aria-hidden="true"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div></div></bigso-chart-panel></div></bigso-dashboard-layout>
    </section>

    <section id="l03" [hidden]="activeLayout() !== 'l03'" class="grid gap-3" aria-labelledby="title-l03"><h2 id="title-l03" class="text-2xl font-semibold">Collection / CRUD</h2><p class="text-sm text-muted-foreground">Búsqueda, filtros, resultados y formularios proyectados; el host ejecuta las operaciones.</p>
      <bigso-collection-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Clientes</h3><p class="text-sm text-muted-foreground">18 registros de ejemplo</p></div><div bigsoCollectionFilters><bigso-filter-bar [model]="filter()" [filters]="filterDefinitions" [total]="2" (modelChange)="filter.set($event)" /></div><div bigsoCollectionResults><bigso-table caption="Clientes de ejemplo" [columns]="tableColumns" [rows]="tableRows" /></div></bigso-collection-layout>
    </section>

    <section id="l04" [hidden]="activeLayout() !== 'l04'" class="grid gap-3" aria-labelledby="title-l04"><h2 id="title-l04" class="text-2xl font-semibold">Entity Detail</h2><p class="text-sm text-muted-foreground">Consulta de entidad con resumen y actividad; no activa edición.</p>
      <bigso-entity-detail-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Andrea Ejemplo</h3><p class="text-sm text-muted-foreground">Cliente · CLI-000184</p></div><div bigsoEntitySections><bigso-detail-summary [groups]="detailGroups" /></div><div bigsoEntityAside><bigso-activity-feed [items]="activity" /></div></bigso-entity-detail-layout>
    </section>

    <section id="l05" [hidden]="activeLayout() !== 'l05'" class="grid gap-3" aria-labelledby="title-l05"><h2 id="title-l05" class="text-2xl font-semibold">Master–Detail</h2><p class="text-sm text-muted-foreground">Lista y detalle en paralelo; se apilan en móvil.</p>
      <bigso-master-detail-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Bandeja de solicitudes</h3><p class="text-sm text-muted-foreground">Revisa el estado y contexto de cada solicitud de acceso.</p></div><div bigsoMasterList class="grid content-start gap-2">@for(request of requests;track request.title;let index=$index){<button type="button" class="grid min-h-20 gap-2 rounded-lg border border-border bg-card p-3 text-start hover:bg-muted/40" [class.border-primary]="selectedRequest()===index" [attr.aria-pressed]="selectedRequest()===index" (click)="selectedRequest.set(index)"><span class="flex flex-wrap items-center justify-between gap-2"><strong class="text-sm">{{request.title}}</strong><bigso-badge [tone]="request.tone">{{request.status}}</bigso-badge></span><span class="text-sm">{{request.requester}}</span><span class="text-xs text-muted-foreground">{{request.application}} · {{request.submitted}}</span></button>}</div><div bigsoMasterDetail class="grid content-start gap-5 rounded-xl border border-border bg-card p-5"><header><p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{{requests[selectedRequest()].status}}</p><h3 class="mt-1 text-xl font-semibold">{{requests[selectedRequest()].title}}</h3><p class="mt-1 text-sm text-muted-foreground">{{requests[selectedRequest()].description}}</p></header><dl class="grid gap-4 sm:grid-cols-2"><div><dt class="text-sm text-muted-foreground">Solicitante</dt><dd class="font-medium">{{requests[selectedRequest()].requester}}</dd></div><div><dt class="text-sm text-muted-foreground">Aplicación</dt><dd class="font-medium">{{requests[selectedRequest()].application}}</dd></div><div><dt class="text-sm text-muted-foreground">Responsable</dt><dd class="font-medium">{{requests[selectedRequest()].owner}}</dd></div><div><dt class="text-sm text-muted-foreground">Prioridad</dt><dd><bigso-badge [tone]="requests[selectedRequest()].priority==='Alta'?'warning':'neutral'">{{requests[selectedRequest()].priority}}</bigso-badge></dd></div></dl><div class="flex flex-wrap gap-2 border-t border-border pt-4"><bigso-button variant="secondary" (click)="announce('Detalle de ' + requests[selectedRequest()].title + ' abierto')">Ver expediente</bigso-button><bigso-button (click)="announce('Decisión de demostración registrada para ' + requests[selectedRequest()].title)">Registrar decisión</bigso-button></div></div></bigso-master-detail-layout>
    </section>

    <section id="l06" [hidden]="activeLayout() !== 'l06'" class="grid gap-3" aria-labelledby="title-l06"><h2 id="title-l06" class="text-2xl font-semibold">Settings</h2><p class="text-sm text-muted-foreground">Preferencias por secciones; el producto define y persiste cada opción.</p>
      <bigso-settings-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Configuración de la organización</h3></div><div bigsoSettingsNavigation class="grid gap-1"><button type="button" class="min-h-11 rounded-md px-3 py-2 text-start" [class.bg-muted]="settingsSection()==='profile'" [attr.aria-current]="settingsSection()==='profile'?'page':null" (click)="settingsSection.set('profile')">Perfil</button><button type="button" class="min-h-11 rounded-md px-3 py-2 text-start" [class.bg-muted]="settingsSection()==='notifications'" [attr.aria-current]="settingsSection()==='notifications'?'page':null" (click)="settingsSection.set('notifications')">Notificaciones</button><button type="button" class="min-h-11 rounded-md px-3 py-2 text-start" [class.bg-muted]="settingsSection()==='security'" [attr.aria-current]="settingsSection()==='security'?'page':null" (click)="settingsSection.set('security')">Seguridad</button></div><div bigsoSettingsSection class="grid gap-3 rounded-xl border border-border bg-card p-5">@switch(settingsSection()){ @case('profile'){<h3 class="font-semibold">Perfil de organización</h3><p class="text-sm text-muted-foreground">Nombre, zona horaria y preferencias regionales.</p><bigso-text-field id="settings-org-name" label="Nombre" value="Bigso Demo" />} @case('notifications'){<h3 class="font-semibold">Notificaciones</h3><p class="text-sm text-muted-foreground">Preferencias para avisos del equipo.</p><bigso-checkbox id="settings-weekly" [checked]="weeklyNotifications()" (checkedChange)="weeklyNotifications.set($event)">Resumen semanal por correo</bigso-checkbox>} @case('security'){<h3 class="font-semibold">Seguridad</h3><p class="text-sm text-muted-foreground">Controles de acceso definidos por tu organización.</p><p class="rounded-md bg-muted p-3 text-sm">La política se administra en el proveedor de identidad.</p>} }<bigso-button (click)="announce('Preferencias de ejemplo guardadas localmente')">Guardar cambios</bigso-button></div></bigso-settings-layout>
    </section>

    <section id="l07" [hidden]="activeLayout() !== 'l07'" class="grid gap-3" aria-labelledby="title-l07"><h2 id="title-l07" class="text-2xl font-semibold">Authentication</h2><p class="text-sm text-muted-foreground">Marco centrado para acceso, registro, recuperación y verificación. Sin sesión real.</p>
      <bigso-authentication-layout><div bigsoAuthBrand><span class="text-lg font-semibold">BIGSO</span><p class="text-sm text-muted-foreground">Accede al espacio de tu organización</p></div><div bigsoAuthForm><bigso-auth-card id="layout-auth" [headingLevel]="2" variant="sign-in" description="Usa tus credenciales corporativas" (submit)="announce('Solicitud de acceso de demostración')"><div class="grid gap-3"><bigso-text-field id="layout-auth-email" label="Correo" type="email" autocomplete="username" [required]="true" /><bigso-text-field id="layout-auth-password" label="Contraseña" type="password" autocomplete="current-password" [required]="true" /></div></bigso-auth-card></div><p bigsoAuthFooter class="text-sm text-muted-foreground">Acceso de demostración · El host define enlaces de recuperación y registro.</p></bigso-authentication-layout>
    </section>

    <section id="l08" [hidden]="activeLayout() !== 'l08'" class="grid gap-3" aria-labelledby="title-l08"><h2 id="title-l08" class="text-2xl font-semibold">Wizard</h2><p class="text-sm text-muted-foreground">Secuencia de pasos reutilizando BL-16; navegación y estado son responsabilidad del host.</p>
      <bigso-wizard-layout><div bigsoLayoutHeader><h3 class="text-lg font-semibold">Nueva organización</h3><p class="text-sm text-muted-foreground">Completa los pasos para preparar el espacio.</p></div><bigso-step-form bigsoWizardStep [steps]="steps" [currentStep]="step()" (previous)="previousStep()" (next)="nextStep()" (submit)="announce('Finalización de demostración emitida')">@if(step()===1){<div class="grid gap-4 md:grid-cols-2"><bigso-text-field id="wizard-org-name" label="Nombre de la organización" value="Grupo Horizonte" [required]="true" /><bigso-text-field id="wizard-org-domain" label="Dominio corporativo" type="text" value="horizonte.example" [required]="true" /><p class="text-sm text-muted-foreground md:col-span-2">Este nombre aparecerá en los espacios y reportes de la organización.</p></div>}@if(step()===2){<div class="grid gap-4 md:grid-cols-2"><bigso-text-field id="wizard-contact-name" label="Nombre del contacto" value="María Rojas" [required]="true" /><bigso-text-field id="wizard-contact-email" label="Correo corporativo" type="email" value="maria@horizonte.example" autocomplete="email" [required]="true" /><bigso-checkbox id="wizard-team-invite" [checked]="inviteTeam()" (checkedChange)="inviteTeam.set($event)">Enviar invitaciones al equipo al finalizar</bigso-checkbox></div>}@if(step()===3){<section class="grid gap-3 rounded-lg border border-border bg-muted/40 p-4" aria-label="Resumen de la organización"><h3 class="font-semibold">Revisa antes de crear</h3><dl class="grid gap-3 sm:grid-cols-2"><div><dt class="text-sm text-muted-foreground">Organización</dt><dd class="font-medium">Grupo Horizonte</dd></div><div><dt class="text-sm text-muted-foreground">Dominio</dt><dd class="font-medium">horizonte.example</dd></div><div><dt class="text-sm text-muted-foreground">Contacto</dt><dd class="font-medium">María Rojas</dd></div><div><dt class="text-sm text-muted-foreground">Invitaciones</dt><dd class="font-medium">{{inviteTeam() ? 'Se enviarán al finalizar' : 'No se enviarán'}}</dd></div></dl></section>}</bigso-step-form><div bigsoWizardProgress class="text-sm text-muted-foreground">Paso {{step()}} de {{steps.length}} · {{steps[step()-1].title}}</div></bigso-wizard-layout>
    </section>

    <section id="l09" [hidden]="activeLayout() !== 'l09'" class="grid gap-3" aria-labelledby="title-l09"><h2 id="title-l09" class="text-2xl font-semibold">Workspace</h2><p class="text-sm text-muted-foreground">Área interactiva genérica; el editor o herramienta de dominio la aporta el producto.</p>
      <bigso-workspace-layout><div bigsoWorkspaceHeader><div><h3 class="text-lg font-semibold">Plan de lanzamiento</h3><p class="text-sm text-muted-foreground">Espacio de trabajo · Guardado hace 2 minutos</p></div><button type="button" class="min-h-11 rounded-md border border-border px-3" (click)="announce('Acción del espacio emitida')">Compartir</button></div><div bigsoWorkspaceToolbar><bigso-button variant="secondary" (click)="announce('Herramienta de selección elegida')">Seleccionar</bigso-button><bigso-button variant="secondary" (click)="announce('Intención de añadir nota emitida')">Añadir nota</bigso-button><bigso-button variant="secondary" (click)="announce('Panel de actividad solicitado')">Ver actividad</bigso-button></div><div bigsoWorkspaceCanvas class="grid min-h-72 content-start gap-4 rounded-xl border border-border bg-muted/40 p-4"><div class="flex flex-wrap items-center justify-between gap-2"><div><p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lanzamiento de producto</p><h3 class="mt-1 font-semibold">Tablero del equipo</h3></div><span class="rounded-full bg-card px-3 py-1 text-xs text-muted-foreground">12 tareas · 3 personas</span></div><div class="grid gap-3 md:grid-cols-3"><article class="grid content-start gap-2 rounded-lg border border-border bg-card p-3"><h4 class="text-sm font-semibold">Por hacer <span class="font-normal text-muted-foreground">· 2</span></h4><div class="rounded-md border border-border p-3"><p class="text-sm font-medium">Revisar mensajes</p><p class="mt-1 text-xs text-muted-foreground">Contenido · hoy</p></div><div class="rounded-md border border-border p-3"><p class="text-sm font-medium">Validar el flujo</p><p class="mt-1 text-xs text-muted-foreground">Diseño · mañana</p></div></article><article class="grid content-start gap-2 rounded-lg border border-border bg-card p-3"><h4 class="text-sm font-semibold">En progreso <span class="font-normal text-muted-foreground">· 1</span></h4><div class="rounded-md border border-border p-3"><p class="text-sm font-medium">Preparar documentación</p><p class="mt-1 text-xs text-muted-foreground">Andrea · 70 %</p></div></article><article class="grid content-start gap-2 rounded-lg border border-border bg-card p-3"><h4 class="text-sm font-semibold">Completado <span class="font-normal text-muted-foreground">· 4</span></h4><div class="rounded-md border border-border p-3"><p class="text-sm font-medium">Crear espacio</p><p class="mt-1 text-xs text-muted-foreground">Listo · ayer</p></div></article></div></div><aside bigsoWorkspaceContext class="rounded-xl border border-border bg-card p-4"><h3 class="font-medium">Detalles del tablero</h3><dl class="mt-3 grid gap-3 text-sm"><div><dt class="text-muted-foreground">Responsable</dt><dd class="font-medium">Andrea Ejemplo</dd></div><div><dt class="text-muted-foreground">Fecha objetivo</dt><dd class="font-medium">20 de diciembre</dd></div><div><dt class="text-muted-foreground">Progreso</dt><dd class="font-medium">7 de 12 tareas</dd></div></dl></aside></bigso-workspace-layout>
    </section>

    <section id="l10" [hidden]="activeLayout() !== 'l10'" class="grid gap-3" aria-labelledby="title-l10"><h2 id="title-l10" class="text-2xl font-semibold">Documentation</h2><p class="text-sm text-muted-foreground">Navegación técnica con índice, artículo y enlaces anterior/siguiente; el host renderiza el contenido.</p>
      <bigso-documentation-layout><div bigsoDocumentationNavigation class="grid gap-2"><strong class="text-sm">Guía de componentes</strong><a href="#docs-overview" class="min-h-11 rounded-md bg-muted px-3 py-2">Introducción</a><a href="#docs-tokens" class="min-h-11 rounded-md px-3 py-2">Tokens</a><a href="#docs-accessibility" class="min-h-11 rounded-md px-3 py-2">Accesibilidad</a></div><div bigsoLayoutHeader><p class="text-sm text-muted-foreground">Guía · Fundamentos</p><h3 id="docs-overview" class="text-2xl font-semibold">Introducción</h3></div><div bigsoDocumentationContent><p>Este Layout define la estructura para documentación técnica y deja el contenido al consumidor.</p><section id="docs-tokens" class="grid gap-2"><h4 class="font-semibold">Tokens</h4><p class="text-sm text-muted-foreground">Los tokens semánticos mantienen la relación con el tema.</p></section><section id="docs-accessibility" class="grid gap-2"><h4 class="font-semibold">Accesibilidad</h4><p class="text-sm text-muted-foreground">El host provee encabezados únicos y enlaces con destinos claros.</p></section></div><div bigsoDocumentationPager><a href="#docs-tokens" class="min-h-11 rounded-md border border-border px-3 py-2">← Sección anterior</a><a href="#docs-accessibility" class="min-h-11 rounded-md border border-border px-3 py-2">Siguiente sección →</a></div></bigso-documentation-layout>
    </section>

    <section id="l11" [hidden]="activeLayout() !== 'l11'" class="grid gap-3" aria-labelledby="title-l11"><h2 id="title-l11" class="text-2xl font-semibold">Marketing</h2><p class="text-sm text-muted-foreground">Marco público corporativo con identidad y contenido suministrados por el producto.</p>
      <bigso-marketing-layout><div bigsoMarketingHeader><a href="#l11" class="font-semibold">BIGSO</a><nav class="flex flex-wrap gap-3" aria-label="Secciones públicas"><a href="#marketing-product">Producto</a><a href="#marketing-company">Empresa</a></nav><button type="button" class="min-h-11 rounded-md border border-border px-3" (click)="announce('Solicitud de contacto emitida')">Contactar</button></div><div bigsoMarketingContent><bigso-cta-section id="marketing-product" title="Una plataforma para trabajar mejor" description="Conecta las herramientas y procesos de tu organización en un solo espacio." actionLabel="Conocer la plataforma" (action)="announce('CTA de ejemplo activada')" /><section id="marketing-company" class="grid gap-2"><h3 class="text-xl font-semibold">Diseñado para equipos</h3><p class="max-w-2xl text-muted-foreground">El contenido de marca, campañas y destinos se definen en el producto público.</p></section></div><div bigsoMarketingFooter class="flex flex-wrap justify-between gap-3 text-sm text-muted-foreground"><span>© BIGSO · Ejemplo local</span><a href="#l01">Privacidad</a><a href="#l01">Contacto</a></div></bigso-marketing-layout>
    </section>
    @if (message()) { <p role="status" aria-live="polite" class="rounded-lg border border-border bg-card p-4">{{message()}}</p> }
  </div>
</bigso-admin-layout>
}
`,
})
export class Layouts {
  constructor() {
    const dark = localStorage.getItem('bigso-theme') === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
  }
  readonly activeLayout = signal(this.validLayout(new URLSearchParams(location.search).get('layout')));
  readonly sidebarComposition = this.resolveSidebarComposition(new URLSearchParams(location.search));
  readonly profilePlacement = this.resolveProfilePlacement(new URLSearchParams(location.search));
  readonly commandState = signal<'closed' | 'open'>('closed');
  readonly activeContextId = signal(this.profileTenantId());
  private readonly router = inject(Router);
  readonly activeSection = () => this.sections.find(section => section.id === this.activeLayout());
  readonly message = signal('');
  readonly step = signal(1);
  readonly weeklyNotifications = signal(true);
  readonly inviteTeam = signal(true);
  readonly settingsSection = signal<'profile'|'notifications'|'security'>('profile');
  readonly selectedRequest = signal(0);
  readonly requests = [
    { title: 'Solicitud 1048', requester: 'Andrea Martínez', application: 'Bigso Finance', submitted: 'Hoy · 9:42 a. m.', owner: 'Carlos Montes', priority: 'Alta', status: 'En revisión', tone: 'warning' as const, description: 'Acceso de analista financiero para revisar los reportes del período.' },
    { title: 'Solicitud 1047', requester: 'Carlos Jiménez', application: 'Directorio BIGSO', submitted: 'Ayer · 3:16 p. m.', owner: 'Equipo de identidad', priority: 'Media', status: 'Pendiente', tone: 'neutral' as const, description: 'Actualización del rol de colaborador a administrador de equipo.' },
    { title: 'Solicitud 1046', requester: 'Zoe Ramírez', application: 'Bigso Analytics', submitted: 'Ayer · 11:08 a. m.', owner: 'Andrea Martínez', priority: 'Baja', status: 'Aprobada', tone: 'success' as const, description: 'Acceso de solo lectura a los tableros compartidos del equipo.' },
  ];
  readonly tableColumns: BigsoTableColumn[] = [{ key: 'name', label: 'Nombre' }, { key: 'email', label: 'Correo' }, { key: 'status', label: 'Estado' }];
  readonly tableRows: BigsoTableRow[] = [{ id: '1', cells: { name: 'Andrea Ejemplo', email: 'andrea@example.com', status: 'Activa' } }, { id: '2', cells: { name: 'Zoe Demo', email: 'zoe@example.com', status: 'Pendiente' } }];
  readonly shellVariants = [
    { id: 'admin', name: 'Administración', description: 'Operación, colecciones y configuración del producto.', brand: 'BIGSO', subtitle: 'Consola de operaciones', footerLabel: 'ORGANIZACIÓN', footerTitle: 'BIGSO · Operaciones', footerDetail: 'Plan corporativo', person: 'Andrea Ejemplo', role: 'Administradora', navigation: [
      { label: 'PLATAFORMA', links: [{ label: 'Resumen', route: '/', exact: true, icon: 'lucideLayoutDashboard' as const }, { label: 'Actividad', route: '/activity', icon: 'lucideLayers' as const }] },
      { label: 'GESTIÓN', collapsible: true, expanded: true, links: [{ label: 'Colecciones', route: '/collections', icon: 'lucideBox' as const }, { label: 'Detalle de entidad', route: '/entity-detail', icon: 'lucideColumns2' as const }, { label: 'Espacio de trabajo', route: '/workspace', icon: 'lucidePanelLeft' as const }] },
      { label: 'CONFIGURACIÓN', collapsible: true, expanded: true, links: [{ label: 'Preferencias', route: '/settings', icon: 'lucideBookOpen' as const }, { label: 'Documentación', route: '/documentation', icon: 'lucideBookOpen' as const }] },
    ] },
    { id: 'workspace', name: 'Workspace', description: 'Proyectos, archivos y colaboración dentro de un espacio.', brand: 'BIGSO', subtitle: 'Workspace · Lanzamiento', footerLabel: 'ESPACIO ACTIVO', footerTitle: 'Lanzamiento Q4', footerDetail: 'Guardado hace 2 min', person: 'Andrea Ejemplo', role: 'Editora del equipo', navigation: [
      { label: 'ESPACIO', links: [{ label: 'Vista general', route: '/', exact: true, icon: 'lucideLayoutDashboard' as const }, { label: 'Actividad reciente', route: '/workspace/activity', icon: 'lucideLayers' as const }] },
      { label: 'PROYECTOS', collapsible: true, expanded: true, links: [{ label: 'Tablero', route: '/workspace/board', icon: 'lucideColumns2' as const }, { label: 'Archivos', route: '/workspace/files', icon: 'lucideBox' as const }, { label: 'Calendario', route: '/workspace/calendar', icon: 'lucidePanelLeft' as const }] },
      { label: 'COLABORACIÓN', collapsible: true, expanded: true, links: [{ label: 'Equipo', route: '/workspace/team', icon: 'lucideBookOpen' as const }, { label: 'Documentos compartidos', route: '/workspace/documents', icon: 'lucideLayers' as const }] },
    ] },
    { id: 'organization', name: 'Organización', description: 'Personas, acceso, políticas y auditoría corporativa.', brand: 'BIGSO', subtitle: 'Administración de identidad', footerLabel: 'TENANT', footerTitle: 'Acme Corporation', footerDetail: '12 aplicaciones conectadas', person: 'Carlos Montes', role: 'Propietario', navigation: [
      { label: 'ORGANIZACIÓN', links: [{ label: 'Resumen', route: '/dashboard', exact: true, icon: 'lucideLayoutDashboard' as const }, { label: 'Miembros', route: '/organization/members', icon: 'lucideLayers' as const }, { label: 'Equipos', route: '/organization/teams', icon: 'lucideBox' as const }] },
      { label: 'ACCESO', collapsible: true, expanded: true, links: [{ label: 'Roles y permisos', route: '/organization/roles', icon: 'lucideColumns2' as const }, { label: 'Sesiones', route: '/organization/sessions', icon: 'lucidePanelLeft' as const }] },
      { label: 'GOBIERNO', collapsible: true, expanded: true, links: [{ label: 'Auditoría', route: '/organization/audit', icon: 'lucideBookOpen' as const }, { label: 'Políticas', route: '/organization/policies', icon: 'lucideLayers' as const }] },
    ] },
  ] as const;
  readonly profileTenants = [
    { id: 'acme', name: 'Acme Corporation', role: 'Administradora' },
    { id: 'bigso', name: 'BIGSO Corporativo', role: 'Propietaria' },
    { id: 'workspace', name: 'Lanzamiento Q4', role: 'Editora' },
  ];
  readonly profileApplications = [
    { appId: 'console', name: 'Consola BIGSO', logoUrl: null },
    { appId: 'analytics', name: 'Analítica', logoUrl: null },
    { appId: 'directory', name: 'Directorio', logoUrl: null },
    { appId: 'access', name: 'Control de acceso', logoUrl: null },
    { appId: 'support', name: 'Soporte', logoUrl: null },
  ];
  readonly sidebarVariant = () => this.shellVariants.find(variant => variant.id === this.sidebarComposition) ?? this.shellVariants[0];
  sidebarProfileUser() {
    const name = this.sidebarVariant().person;
    return { name, email: `${name.toLowerCase().replaceAll(' ', '.')}@bigso.com`, initials: name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase() };
  }
  profileTenantId(): string { return this.sidebarComposition === 'workspace' ? 'workspace' : this.sidebarComposition === 'organization' ? 'acme' : 'bigso'; }
  activeContextName(): string { return this.profileTenants.find(tenant => tenant.id === this.activeContextId())?.name ?? 'Contexto actual'; }
  activeContextRole(): string { return this.profileTenants.find(tenant => tenant.id === this.activeContextId())?.role ?? 'Contexto actual'; }
  readonly navigation = this.sidebarVariant().navigation;
  readonly commandItems = this.navigation.flatMap(group => group.links.map(link => ({ label: link.label, route: link.route })));
  readonly sections = [
    { id: 'l01', name: 'Application Shell', description: 'Navegación persistente, identidad, utilidades y área de contenido.' }, { id: 'l02', name: 'Dashboard', description: 'Indicadores, métricas y reportes en una página de operación.' },
    { id: 'l03', name: 'Collection / CRUD', description: 'Búsqueda, filtros, tabla, estados y acciones de colección.' }, { id: 'l04', name: 'Entity Detail', description: 'Resumen, atributos y actividad de una entidad.' },
    { id: 'l05', name: 'Master–Detail', description: 'Lista y detalle simultáneos, con selección local.' }, { id: 'l06', name: 'Settings', description: 'Preferencias agrupadas con navegación por secciones.' },
    { id: 'l07', name: 'Authentication', description: 'Acceso centrado con marca, formulario y ayudas.' }, { id: 'l08', name: 'Wizard', description: 'Proceso secuencial con progreso, paso y acciones.' },
    { id: 'l09', name: 'Workspace', description: 'Toolbar, área de trabajo y panel contextual.' }, { id: 'l10', name: 'Documentation', description: 'Índice técnico, contenido de artículo y paginación.' }, { id: 'l11', name: 'Marketing', description: 'Marco público para navegación, contenido y llamadas a la acción.' },
  ];
  readonly metrics: BigsoMetric[] = [
    { label: 'Clientes activos', value: '1.284', context: 'Este mes', trend: '+8,2 %' },
    { label: 'Solicitudes', value: '326', context: 'Últimos 30 días', trend: '12 pendientes' },
    { label: 'Ingresos', value: '$48,2 M', context: 'COP · período actual', trend: '+3,1 %' },
    { label: 'Conversión', value: '4,8 %', context: 'Último mes', trend: '+0,4 puntos' },
  ];
  readonly detailGroups: BigsoDetailGroup[] = [{ title: 'Información general', items: [{ label: 'Nombre', value: 'Andrea Ejemplo' }, { label: 'Identificador', value: 'CLI-000184' }, { label: 'Correo', value: 'andrea@example.com' }, { label: 'Estado', value: 'Activo' }] }, { title: 'Cuenta', items: [{ label: 'Creada', value: '12 de octubre de 2026' }, { label: 'Responsable', value: 'Operaciones' }] }];
  readonly activity: BigsoActivityItem[] = [{ id: 'event-1', dateTime: '2026-12-12T09:42:00-05:00', dateLabel: 'Hoy · 9:42 a. m.', description: 'Se actualizó la información de contacto.', actor: 'Andrea Ejemplo' }, { id: 'event-2', dateTime: '2026-12-11T15:12:00-05:00', dateLabel: 'Ayer · 3:12 p. m.', description: 'Se confirmó la dirección de facturación.', actor: 'Operaciones', status: 'Completado' }];
  readonly filterDefinitions: BigsoFilterDefinition[] = [{ key: 'status', label: 'Estado', options: [{ value: 'active', label: 'Activo' }, { value: 'pending', label: 'Pendiente' }] }];
  readonly filter = signal<BigsoFilterModel>({ query: '', filters: { status: '' } });
  readonly steps: BigsoFormStep[] = [{ id: 'company', title: 'Organización' }, { id: 'contact', title: 'Contacto' }, { id: 'review', title: 'Revisión' }];

  toggleTheme(): void {
    const dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    localStorage.setItem('bigso-theme', dark ? 'dark' : 'light');
  }
  resolveProfilePlacement(params: URLSearchParams): 'header' | 'sidebar' { return params.get('user') === 'sidebar' ? 'sidebar' : 'header'; }
  resolveSidebarComposition(params: URLSearchParams): string {
    const requested = params.get('sidebar');
    if (['admin', 'workspace', 'organization'].includes(requested ?? '')) return requested!;
    if (params.get('layout') === 'l06') return 'organization';
    if (params.get('layout') === 'l09') return 'workspace';
    return 'admin';
  }
  validLayout(value: string | null): string { return ['l01','l02','l03','l04','l05','l06','l07','l08','l09','l10','l11'].includes(value ?? '') ? value! : ''; }
  isStandaloneLayout(): boolean { return ['l07','l10','l11'].includes(this.activeLayout()); }
  layoutUrl(id: string): string {
    const sidebar = id === 'l06' ? 'organization' : id === 'l09' ? 'workspace' : 'admin';
    return `?demo=layouts&layout=${id}&sidebar=${sidebar}&user=${this.profilePlacement}`;
  }
  sidebarVariantUrl(id: string): string { return `?demo=layouts&layout=l01&sidebar=${id}&user=${this.profilePlacement}`; }
  sidebarProfileUrl(): string { return `?demo=layouts&layout=l01&sidebar=admin&user=sidebar`; }
  announce(text: string): void { this.message.set(text); }
  openCommand(): void { this.commandState.set('open'); }
  navigateCommand(route: string, label: string): void { void this.router.navigateByUrl(`${route}${location.search}`); this.announce(`Destino seleccionado: ${label}`); }
  selectContext(id: string): void { this.activeContextId.set(id); this.announce(`Contexto cambiado: ${this.activeContextName()}`); }
  runThemeCommand(): void { this.toggleTheme(); this.announce('Tema actualizado'); }
  @HostListener('document:keydown', ['$event'])
  onCommandShortcut(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); this.openCommand(); }
  }
  previousStep(): void { this.step.update(value => Math.max(1, value - 1)); }
  nextStep(): void { this.step.update(value => Math.min(this.steps.length, value + 1)); }
}
